// src/components/layout/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ isLoggedIn, onLogout }) => {
  return (
    <nav className="fixed w-full top-0 p-4 shadow-lg z-50">
      <div className="container mx-auto flex items-center">
        <div className="flex items-center">
          <img
            src="/public/wolf logo.png"
            alt="Logo CTF"
            // Efek neon cyan pada logo
            className="w-12 h-auto mr-2 filter drop-shadow-[0_0_8px_white]"
          />
          <Link
            to="/"
            // Teks utama "WCTF" dengan warna neon cyan
            className="text-xl font-bold text-[#00ffcc] hover:text-[#ff0077] transition-colors"
            // Efek glow neon cyan
          > WCTF
          </Link>
        </div>
        <ul className="flex space-x-4 ml-auto font-bold"> {/* Menambahkan font-bold di sini */}
          <li>
            <Link to="/" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Home</Link>
          </li>
          {isLoggedIn ? (
            <>
              <li>
                <Link to="/challenges" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Challenge</Link>
              </li>
              <li><Link to="/leaderboard" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Leaderboard</Link></li>
              <li><Link to="/score-graph" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Grafik Score</Link></li>
              <li><Link to="/profile" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Profile</Link></li>
              <li>
                <button onClick={onLogout} className="text-[#ff0077] hover:text-[#f9f871] transition-colors">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Login</Link>
              </li>
              <li>
                <Link to="/register" className="text-[#00ffcc] hover:text-[#ff0077] transition-colors">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;