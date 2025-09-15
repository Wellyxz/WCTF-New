// src/components/pages/AuthPage.jsx
import React, { useState, useEffect } from 'react'; // Impor useEffect
import LoginForm from '../auth/LoginForm';
import RegisterForm from '../auth/RegisterForm'; // Pastikan path ini benar

const AuthPage = ({ isLogin: initialIsLogin, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(initialIsLogin);

  // Gunakan useEffect untuk menyinkronkan state 'isLogin' internal
  // dengan 'initialIsLogin' prop yang datang dari App.jsx
  useEffect(() => {
    setIsLogin(initialIsLogin);
  }, [initialIsLogin]); // Effect ini akan berjalan setiap kali initialIsLogin berubah

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <div className="bg-gray-800 rounded-lg shadow-xl p-8 max-w-md w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">
          {isLogin ? 'Login' : 'Daftar Akun'}
        </h2>
        
        {isLogin ? (
          <LoginForm onLoginSuccess={onLoginSuccess} />
        ) : (
          <RegisterForm onRegisterSuccess={() => setIsLogin(true)} />
        )}
        
        <div className="mt-6 text-center">
          <button
            onClick={toggleAuthMode}
            className="text-blue-400 hover:underline"
          >
            {isLogin ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;