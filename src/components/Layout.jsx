import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { path: '/dashboard', label: '', text: 'Dashboard' },
    { path: '/candidates', label: '', text: 'Candidates' },
    { path: '/grades', label: '', text: 'Grades' },
    { path: '/reports', label: '', text: 'Reports' },
  ];

  const handleLogout = async () => {
    try {
      await api.logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">

      {/* ===== TOP HEADER BAR WITH RWANDA FLAG COLORS ===== */}
      <header
        className="sticky top-0 z-50 shadow-lg"
        style={{
          background: 'linear-gradient(to right, blue 0%, yellow 50%, green 100%)'
        }}
      >
        <div className="bg-black/20 backdrop-blur-sm">
          <div className="flex items-center justify-between px-4 py-3">

            {/* Left: Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/30">
                ⭐
              </div>
              <div className="hidden sm:block">
                <h1 className="text-white font-bold text-xl drop-shadow-md">Rwanda DL</h1>
                <p className="text-xs text-white/80 -mt-1 drop-shadow">Management System</p>
              </div>
            </div>

            {/* Center: Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1">
              {menuItems.map(item => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${isActive
                      ? 'bg-white/25 text-white font-medium shadow-md border border-white/20 backdrop-blur-sm'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                      }`}
                  >
                    <span className="text-lg drop-shadow-sm">{item.label}</span>
                    <span className="text-sm font-medium drop-shadow-sm">{item.text}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {/* Notification */}
              <button className="relative p-2 text-white/90 hover:text-white hover:bg-white/15 rounded-lg transition-colors">
                <svg className="w-6 h-6 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-sm"></span>
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur-sm text-white hover:bg-white/25 hover:text-white rounded-lg transition-colors text-sm font-medium border border-white/20"
              >
                <span className="drop-shadow-sm"></span>
                <span className="drop-shadow-sm">Logout</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white p-2 hover:bg-white/15 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 drop-shadow-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden border-t border-white/20"
            style={{
              background: 'linear-gradient(to right, blue 0%, yellow 50%, green 100%)'
            }}
          >
            <div className="bg-black/20 backdrop-blur-sm">
              <nav className="p-4 space-y-1">
                {menuItems.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${location.pathname === item.path
                      ? 'bg-white/25 text-white font-medium border border-white/20'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                      }`}
                  >
                    <span className="text-xl drop-shadow-sm">{item.label}</span>
                    <span className="drop-shadow-sm">{item.text}</span>
                  </Link>
                ))}
                <button
                  onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-white/90 hover:bg-white/15 rounded-lg transition-colors mt-2"
                >
                  <span className="drop-shadow-sm"></span>
                  <span className="drop-shadow-sm">Logout</span>
                </button>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

export default Layout;