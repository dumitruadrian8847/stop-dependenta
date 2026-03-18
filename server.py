from fastapi import FastAPI, HTTPException, Depends, Request, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
from datetime import datetime, timedelta
from typing import Optional

# Import models and auth
from models import (
    User, UserCreate, UserLogin, UserResponse,
    Payment, Token, TokenData
)
from auth import (
    get_password_hash, verify_password, 
    create_access_token, decode_access_token
)

# Stripe integration
from emergentintegrations.payments.stripe.checkout import (
    StripeCheckout, CheckoutSessionResponse, 
    CheckoutStatusResponse, CheckoutSessionRequest
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Stripe setup
STRIPE_API_KEY = os.getenv("STRIPE_API_KEY", "sk_test_emergent")

# Create the main app
app = FastAPI(title="Ghid Dependență API")

# Security
security = HTTPBearer()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# ============ AUTH DEPENDENCIES ============

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    """Get current authenticated user"""
    token = credentials.credentials
    payload = decode_access_token(token)
    
    if payload is None:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    
    email = payload.get("sub")
    if email is None:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = await db.users.find_one({"email": email})
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user


# ============ AUTH ENDPOINTS ============

@app.post("/api/auth/signup", response_model=Token)
async def signup(user_data: UserCreate):
    """Register a new user"""
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = get_password_hash(user_data.password)
    user_dict = {
        "email": user_data.email,
        "name": user_data.name,
        "hashed_password": hashed_password,
        "is_premium": False,
        "chapters_unlocked": [1],  # Capitol 1 gratuit
        "created_at": datetime.utcnow()
    }
    
    result = await db.users.insert_one(user_dict)
    
    # Create access token
    access_token = create_access_token(data={"sub": user_data.email})
    
    logger.info(f"New user registered: {user_data.email}")
    return {"access_token": access_token, "token_type": "bearer"}


@app.post("/api/auth/login", response_model=Token)
async def login(credentials: UserLogin):
    """Login user"""
    user = await db.users.find_one({"email": credentials.email})
    
    if not user or not verify_password(credentials.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    # Create access token
    access_token = create_access_token(data={"sub": credentials.email})
    
    logger.info(f"User logged in: {credentials.email}")
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/api/auth/me", response_model=UserResponse)
async def get_me(current_user: dict = Depends(get_current_user)):
    """Get current user info"""
    return UserResponse(
        id=str(current_user["_id"]),
        email=current_user["email"],
        name=current_user.get("name"),
        is_premium=current_user.get("is_premium", False),
        chapters_unlocked=current_user.get("chapters_unlocked", [1])
    )


# ============ PAYMENT ENDPOINTS ============

# Fixed price package
PREMIUM_PACKAGE = {
    "amount": 29.0,
    "currency": "RON",
    "description": "Acces complet la toate capitolele + PDF descărcabil"
}

@app.post("/api/payment/create-checkout", response_model=CheckoutSessionResponse)
async def create_checkout_session(
    request: Request,
    origin_url: str = Header(None, alias="origin"),
    current_user: dict = Depends(get_current_user)
):
    """Create Stripe checkout session for premium access"""
    
    # Check if user already has premium
    if current_user.get("is_premium", False):
        raise HTTPException(status_code=400, detail="You already have premium access")
    
    # Get base URL from origin or request
    if origin_url:
        base_url = origin_url
    else:
        base_url = str(request.base_url).rstrip('/')
    
    # Build URLs
    success_url = f"{base_url}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{base_url}/capitole"
    
    # Initialize Stripe
    webhook_url = f"{base_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Create checkout session
    checkout_request = CheckoutSessionRequest(
        amount=PREMIUM_PACKAGE["amount"],
        currency=PREMIUM_PACKAGE["currency"].lower(),
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "user_id": str(current_user["_id"]),
            "email": current_user["email"],
            "package": "premium"
        }
    )
    
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Create pending payment record
    payment_dict = {
        "user_id": str(current_user["_id"]),
        "amount": PREMIUM_PACKAGE["amount"],
        "currency": PREMIUM_PACKAGE["currency"],
        "stripe_session_id": session.session_id,
        "status": "pending",
        "created_at": datetime.utcnow()
    }
    await db.payments.insert_one(payment_dict)
    
    logger.info(f"Checkout session created for user: {current_user['email']}")
    return session


@app.get("/api/payment/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_payment_status(
    session_id: str,
    request: Request,
    current_user: dict = Depends(get_current_user)
):
    """Check payment status and update user access"""
    
    # Initialize Stripe
    base_url = str(request.base_url).rstrip('/')
    webhook_url = f"{base_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
    
    # Get checkout status from Stripe
    checkout_status = await stripe_checkout.get_checkout_status(session_id)
    
    # Find payment record
    payment = await db.payments.find_one({"stripe_session_id": session_id})
    
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")
    
    # If payment is complete and not yet processed
    if checkout_status.payment_status == "paid" and payment["status"] == "pending":
        # Update payment status
        await db.payments.update_one(
            {"stripe_session_id": session_id},
            {
                "$set": {
                    "status": "completed",
                    "completed_at": datetime.utcnow(),
                    "stripe_payment_intent": checkout_status.metadata.get("payment_intent")
                }
            }
        )
        
        # Grant premium access
        await db.users.update_one(
            {"_id": current_user["_id"]},
            {
                "$set": {
                    "is_premium": True,
                    "chapters_unlocked": list(range(1, 10))  # Toate capitolele 1-9
                }
            }
        )
        
        logger.info(f"Premium access granted to user: {current_user['email']}")
    
    return checkout_status


@app.post("/api/webhook/stripe")
async def stripe_webhook(request: Request):
    """Handle Stripe webhook events"""
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    try:
        # Initialize Stripe
        base_url = str(request.base_url).rstrip('/')
        webhook_url = f"{base_url}/api/webhook/stripe"
        stripe_checkout = StripeCheckout(api_key=STRIPE_API_KEY, webhook_url=webhook_url)
        
        # Handle webhook
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        logger.info(f"Webhook event received: {webhook_response.event_type}")
        
        # Process based on event type
        if webhook_response.event_type == "checkout.session.completed":
            if webhook_response.payment_status == "paid":
                # Update payment and user
                user_id = webhook_response.metadata.get("user_id")
                if user_id:
                    await db.payments.update_one(
                        {"stripe_session_id": webhook_response.session_id},
                        {"$set": {"status": "completed", "completed_at": datetime.utcnow()}}
                    )
                    
                    await db.users.update_one(
                        {"_id": user_id},
                        {
                            "$set": {
                                "is_premium": True,
                                "chapters_unlocked": list(range(1, 10))
                            }
                        }
                    )
                    logger.info(f"Webhook: Premium granted to user {user_id}")
        
        return {"status": "success"}
    
    except Exception as e:
        logger.error(f"Webhook error: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))


# ============ CHAPTER ACCESS ENDPOINTS ============

@app.get("/api/chapters/access")
async def get_chapter_access(current_user: dict = Depends(get_current_user)):
    """Get user's chapter access"""
    return {
        "is_premium": current_user.get("is_premium", False),
        "chapters_unlocked": current_user.get("chapters_unlocked", [1])
    }


@app.get("/api/chapters/{chapter_id}")
async def get_chapter(
    chapter_id: int,
    current_user: dict = Depends(get_current_user)
):
    """Check if user can access chapter"""
    chapters_unlocked = current_user.get("chapters_unlocked", [1])
    is_premium = current_user.get("is_premium", False)
    
    # Capitol 1 is always free
    if chapter_id == 1:
        has_access = True
    elif is_premium:
        has_access = True
    elif chapter_id in chapters_unlocked:
        has_access = True
    else:
        has_access = False
    
    return {
        "chapter_id": chapter_id,
        "has_access": has_access,
        "is_preview_only": not has_access
    }


# ============ PDF DOWNLOAD ENDPOINT ============

@app.get("/api/pdf/download-url")
async def get_pdf_download_url(current_user: dict = Depends(get_current_user)):
    """Get PDF download URL (only for premium users)"""
    if not current_user.get("is_premium", False):
        raise HTTPException(status_code=403, detail="Premium access required to download PDF")
    
    # Return the PDF page URL
    return {
        "download_url": "/ghid-pdf",
        "message": "Navigate to this URL and use browser's Print to PDF"
    }


# ============ HEALTH CHECK ============

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat()
    }


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
