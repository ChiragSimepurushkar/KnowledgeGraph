import { createContext, useState, useEffect, useCallback, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { fetchDataFromApi } from './utils/api';

// Layout Components (Placeholders for now)
const Header = () => (
  <header className="glass p-4 sticky top-0 z-50 flex justify-between items-center">
    <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
      KnowledgeGraph
    </div>
    <div className="flex gap-4">
      <a href="/login" className="text-text-secondary hover:text-white transition">Login</a>
    </div>
  </header>
);

const Footer = () => (
  <footer className="p-6 text-center text-text-secondary text-sm border-t border-border mt-auto">
    © 2026 Dynamic Knowledge Graph Builder
  </footer>
);

// Pages (Basic scaffolds)
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import SyllabusView from './pages/Syllabus';
import ForgotPassword from './pages/ForgotPassword';
import Verify from './pages/Verify';
import Profile from './pages/Profile';

export const MyContext = createContext();

function App() {
  const [userData, setUserData] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const isRedirecting = useRef(false);

  const openAlertBox = (status, msg) => {
    if (status === 'success') {
      toast.success(msg, {
        style: { background: 'var(--surface)', color: '#fff', border: '1px solid var(--border)' }
      });
    } else {
      toast.error(msg, {
        style: { background: 'var(--surface)', color: '#fff', border: '1px solid var(--error)' }
      });
    }
  };

  const checkUserSession = useCallback(async () => {
    const token = localStorage.getItem('accesstoken');
    if (!token) {
      setIsLogin(false);
      setUserData(null);
      return;
    }

    try {
      const res = await fetchDataFromApi(`/api/user/user-details`);

      if (res?.error === true) {
        if (res?.message === "You have not login") {
          if (isRedirecting.current) return;
          isRedirecting.current = true;
          localStorage.removeItem("accesstoken");
          localStorage.removeItem("refreshToken");
          setUserData(null);
          setIsLogin(false);
          openAlertBox("error", "Your session has expired. Please login again.");
        }
      } else if (res?.data) {
        setUserData(res.data);
        setIsLogin(true);
      }
    } catch (err) {
      console.error("Error checking session:", err);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accesstoken');
    if (token) {
      checkUserSession();
    }
  }, [checkUserSession]);

  const values = {
    isLogin, setIsLogin,
    userData, setUserData,
    openAlertBox,
    checkUserSession
  };

  return (
    <BrowserRouter>
      <MyContext.Provider value={values}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 flex flex-col pt-6 pb-12 px-4 max-w-7xl mx-auto w-full relative">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/verify" element={<Verify />} />

              {/* Protected Routes (Using simple mock protection for now) */}
              <Route path="/" element={isLogin ? <Dashboard /> : <Navigate to="/login" replace />} />
              <Route path="/onboarding" element={isLogin ? <Onboarding /> : <Navigate to="/login" replace />} />
              <Route path="/path/:id" element={isLogin ? <SyllabusView /> : <Navigate to="/login" replace />} />
              <Route path="/profile" element={isLogin ? <Profile /> : <Navigate to="/login" replace />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" />
      </MyContext.Provider>
    </BrowserRouter>
  );
}

export default App;
