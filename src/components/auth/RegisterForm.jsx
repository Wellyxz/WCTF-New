// src/components/auth/RegisterForm.jsx
import React, { useState } from 'react';
import { supabase } from '../../api/supabaseClient';

const RegisterForm = ({ onRegisterSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Password tidak cocok.');
      return;
    }

    try {
      // Langkah 1: Pendaftaran otentikasi Supabase
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email,
        password: password,
      });

      if (signUpError) throw signUpError;

      // Mendapatkan ID pengguna yang baru terdaftar
      const userId = data.user.id;

      // Langkah 2: Simpan username ke tabel 'profiles'
      const { error: insertError } = await supabase
        .from('profiles')
        .insert([{ id: userId, username: username }]);

      if (insertError) throw insertError;

      console.log('Pendaftaran berhasil:', data.user);
      setSuccess('Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi.');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setUsername('');

    } catch (error) {
      setError(error.message);
      console.error('Error saat pendaftaran:', error.message);
    }
  };

  return (
    <form onSubmit={handleRegister} className="flex flex-col space-y-4">
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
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
      <input
        type="password"
        placeholder="Konfirmasi Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="p-3 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {error && <p className="text-red-500 text-center">{error}</p>}
      {success && <p className="text-green-500 text-center">{success}</p>}
      <button
        type="submit"
        className="py-3 bg-blue-600 rounded-md font-bold hover:bg-blue-700 transition-colors"
      >
        Daftar
      </button>
    </form>
  );
};

export default RegisterForm;