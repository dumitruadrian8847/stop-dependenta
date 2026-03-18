# 📦 IMPORT INSTRUCTIONS - Ghid Dependență Application

## 🎯 Quick Start - Importare pe Nou Cont Emergent

### Method 1: GitHub Import (RECOMANDAT)

#### Pasul 1: Urcă pe GitHub (Din Contul Actual)

```bash
# 1. Creează repository nou pe GitHub
# https://github.com/new
# Name: ghid-dependenta
# Private/Public: la alegere

# 2. În contul Emergent actual, deschide terminal:
cd /app

# 3. Inițializează git (dacă nu e deja)
git init

# 4. Adaugă .gitignore
cat > .gitignore << 'EOF'
# Frontend
frontend/node_modules/
frontend/build/
frontend/.env

# Backend
backend/__pycache__/
backend/.env
backend/*.pyc

# Logs
*.log

# IDE
.vscode/
.idea/

# OS
.DS_Store
EOF

# 5. Commit toate fișierele
git add .
git commit -m "Initial commit: Ghid Dependenta - Complete app"

# 6. Conectează la GitHub (înlocuiește USERNAME)
git remote add origin https://github.com/USERNAME/ghid-dependenta.git
git branch -M main
git push -u origin main
```

#### Pasul 2: Importă în Noul Cont Emergent

1. **Login în noul cont Emergent**
2. **New Project** → "Import from GitHub"
3. **Connect GitHub** → autorizează
4. **Select Repository**: ghid-dependenta
5. **Template**: React + FastAPI + MongoDB
6. **Import** → așteaptă setup automat
7. **Continuă la configurare** (vezi mai jos)

---

### Method 2: ZIP Download & Upload (Alternativă)

#### Pasul 1: Download ZIP (Din Contul Actual)

```bash
# Create ZIP
cd /tmp/ghid-dependenta-export
zip -r ghid-dependenta-complete.zip . -x "*/node_modules/*" -x "*/__pycache__/*" -x "*/build/*"

# Download link
echo "ZIP created at: /tmp/ghid-dependenta-export/ghid-dependenta-complete.zip"
```

**Download via browser:**
- Code Server → File → Download: `/tmp/ghid-dependenta-export/ghid-dependenta-complete.zip`

#### Pasul 2: Upload în Noul Cont

1. **New Project** în noul cont Emergent
2. **Template**: React + FastAPI + MongoDB
3. **Open Code Server**
4. **Upload ZIP**: File → Upload → ghid-dependenta-complete.zip
5. **Extract**:
```bash
cd /app
unzip ghid-dependenta-complete.zip
```

---

## ⚙️ CONFIGURARE ÎN NOUL CONT

### Step 1: Backend Environment Variables

```bash
cd /app/backend

# Creează .env
cat > .env << 'EOF'
MONGO_URL="mongodb://localhost:27017"
DB_NAME="dependenta_db"
JWT_SECRET_KEY="GENERATE_NEW_SECRET_HERE"
STRIPE_API_KEY="sk_test_emergent"
CORS_ORIGINS="*"
EOF

# Generate JWT Secret
python3 -c "import secrets; print(secrets.token_hex(32))"
# Copiază output-ul și înlocuiește GENERATE_NEW_SECRET_HERE
```

### Step 2: Frontend Environment Variables

```bash
cd /app/frontend

# Creează .env
# Înlocuiește YOUR_APP_NAME cu numele aplicației din Emergent
cat > .env << 'EOF'
REACT_APP_BACKEND_URL=https://YOUR_APP_NAME.preview.emergentagent.com
EOF
```

**Important:** Găsești URL-ul în dashboard Emergent, în secțiunea "App Info"

### Step 3: Install Dependencies

```bash
# Backend
cd /app/backend
pip install -r requirements.txt

# Frontend
cd /app/frontend
yarn install
# SAU
npm install
```

### Step 4: Start Services

```bash
# Restart toate serviciile
sudo supervisorctl restart all

# Verifică status
sudo supervisorctl status
```

### Step 5: Verificare

```bash
# Backend health check
curl https://YOUR_APP_NAME.preview.emergentagent.com/api/health

# Frontend
# Deschide în browser: https://YOUR_APP_NAME.preview.emergentagent.com
```

---

## 📋 CHECKLIST POST-IMPORT

### Configuration
- [ ] Backend .env creat cu JWT secret nou
- [ ] Frontend .env creat cu backend URL corect
- [ ] Dependencies instalate (backend + frontend)
- [ ] Services restarted

### Testing
- [ ] Backend health endpoint răspunde
- [ ] Frontend se încarcă în browser
- [ ] Signup funcționează
- [ ] Login funcționează
- [ ] Chapters se afișează
- [ ] Paywall se afișează corect

### Database
- [ ] MongoDB rulează (sudo systemctl status mongod)
- [ ] Connection string corect în backend/.env

---

## 🔧 TROUBLESHOOTING

### Backend nu pornește

```bash
# Check logs
tail -f /var/log/supervisor/backend.err.log

# Verifică dependencies
cd /app/backend
pip install -r requirements.txt

# Restart
sudo supervisorctl restart backend
```

### Frontend nu compilează

```bash
# Check logs
tail -f /var/log/supervisor/frontend.err.log

# Clean install
cd /app/frontend
rm -rf node_modules yarn.lock
yarn install

# Restart
sudo supervisorctl restart frontend
```

### MongoDB connection error

```bash
# Check MongoDB
sudo systemctl status mongod

# Start dacă e oprit
sudo systemctl start mongod

# Verifică connection string în backend/.env
cat /app/backend/.env | grep MONGO_URL
```

### CORS errors

```bash
# Verifică că backend/.env are:
CORS_ORIGINS="*"

# Sau specific:
CORS_ORIGINS="https://YOUR_APP_NAME.preview.emergentagent.com"
```

---

## 📞 SUPPORT

### Documentație Completă
- `/app/DOCUMENTATIE_COMPLETA.md` - Setup complet, API docs, testing
- `/app/DEPLOYMENT_READINESS_REPORT.md` - Health checks, validare

### Quick Commands

```bash
# Restart all
sudo supervisorctl restart all

# Check status
sudo supervisorctl status

# Backend logs
tail -f /var/log/supervisor/backend.err.log

# Frontend logs
tail -f /var/log/supervisor/frontend.err.log

# Health check
curl https://YOUR_APP_NAME.preview.emergentagent.com/api/health
```

---

## ✅ SUCCESS INDICATORS

Aplicația e gata când:
- ✅ Backend health returns: `{"status": "healthy"}`
- ✅ Frontend se încarcă fără erori în browser
- ✅ Poți face signup cu un user nou
- ✅ Poți vedea lista de capitole după login
- ✅ Capitol 1 e deblocat, restul blocate
- ✅ Paywall apare în capitolele blocate

---

## 🚀 NEXT STEPS DUPĂ IMPORT

1. **Testează flow-ul complet**:
   - Signup → Login → Chapters → Paywall

2. **Stripe Setup** (pentru plăți reale):
   - Creează cont Stripe
   - Obține LIVE API keys
   - Update `STRIPE_API_KEY` în backend/.env
   - Configure webhook URL în Stripe Dashboard

3. **Production Deployment**:
   - Deploy frontend pe Netlify/Vercel
   - Deploy backend pe Railway/Render
   - Update environment variables
   - Test payment flow

4. **Go Live**:
   - Marketing & SEO
   - Launch! 🎉

---

**SUCCES CU NOUA APLICAȚIE! 🚀**
