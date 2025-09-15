// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import AuthPage from './components/pages/AuthPage';
import HomePage from './components/pages/HomePage';
import ChallengeList from './components/challenges/ChallengeList';
import { supabase } from './api/supabaseClient';

const AuthPageWrapper = ({ isLogin, onLoginSuccess, isLoggedIn }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/challenges', { replace: true });
    }
  }, [isLoggedIn, navigate]);

  if (isLoggedIn) {
    return null;
  }
  
  return <AuthPage isLogin={isLogin} onLoginSuccess={onLoginSuccess} />;
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsLoggedIn(!!session);
      setLoading(false);
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d] text-[#eaeaea]">
        Memuat...
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#0d0d0d] text-[#eaeaea] font-sans">
        <header className="relative z-50">
          <Navbar 
            isLoggedIn={isLoggedIn} 
            onLogout={handleLogout} 
          />
        </header>
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route 
              path="/login" 
              element={<AuthPageWrapper isLogin={true} onLoginSuccess={handleLoginSuccess} isLoggedIn={isLoggedIn} />} 
            />
            <Route 
              path="/register" 
              element={<AuthPageWrapper isLogin={false} onLoginSuccess={handleLoginSuccess} isLoggedIn={isLoggedIn} />} 
            />
            <Route path="/challenges" element={isLoggedIn ? <ChallengeList /> : <AuthPage isLogin={true} onLoginSuccess={handleLoginSuccess} />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <footer className="bg-black p-4 text-center text-sm text-[#eaeaea]">
          <p>&copy; 2025 Platform CTF. Dibuat oleh Waly.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;