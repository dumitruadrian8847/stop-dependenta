import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ChaptersPage from "./pages/ChaptersPage";
import ChapterView from "./pages/ChapterView";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";
import PDFGuide from "./pages/PDFGuide";
import Home from "./pages/Home"; // Original landing page

function App() {
  return (
    <AuthProvider>
      <div className="App">
        <BrowserRouter>
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/landing" element={<Home />} /> {/* Original landing */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            {/* Protected Routes */}
            <Route
              path="/capitole"
              element={
                <ProtectedRoute>
                  <ChaptersPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/capitol/:id"
              element={
                <ProtectedRoute>
                  <ChapterView />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ghid-pdf"
              element={
                <ProtectedRoute>
                  <PDFGuide />
                </ProtectedRoute>
              }
            />
            
            {/* Checkout Routes */}
            <Route
              path="/checkout/success"
              element={
                <ProtectedRoute>
                  <CheckoutSuccess />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout/cancel"
              element={
                <ProtectedRoute>
                  <CheckoutCancel />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AuthProvider>
  );
}

export default App;
