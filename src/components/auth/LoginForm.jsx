// src/components/auth/LoginForm.jsx
import React, { useState } from 'react';
import { supabase } from '../../api/supabaseClient';

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) throw error;
      
      console.log('Login berhasil!', data.user);
      onLoginSuccess();
    } catch (error) {
      setError(error.message);
      console.error('Error saat login:', error.message);
    }
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col space-y-4">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {error && <p className="text-red-500 text-center">{error}</p>}
      <button
        type="submit"
        className="py-3 bg-blue-600 rounded-md font-bold hover:bg-blue-700 transition-colors"
      >
        Login
      </button>
    </form>
  );
};

export default LoginForm;