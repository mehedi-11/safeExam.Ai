import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { LogOut, Shield, GraduationCap, User, Sparkles } from 'lucide-react';
import { API_BASE_URL } from '../api/axiosConfig';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const getRoleIcon = () => {
    if (user.role === 'admin') return <Shield size={18} className="text-[#FF6347]" />;
    if (user.role === 'teacher') return <GraduationCap size={18} className="text-[#FF6347]" />;
    return <User size={18} className="text-[#FF6347]" />;
  };

  const isInsightsActive = location.pathname.includes('/student') && location.search.includes('tab=insights');

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6 mt-3">
      <nav className="max-w-7xl mx-auto card-3d px-4 sm:px-6 py-3 flex justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 group w-fit">
            <span className="w-9 h-9 rounded-xl bg-[#FF6347] shadow-[0_4px_0_0_#c3361d] flex items-center justify-center text-white font-quantico font-bold text-lg group-hover:-translate-y-0.5 transition-transform">
              S
            </span>
            <div className="leading-tight">
              <span className="block font-quantico font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                SExam<span className="text-[#FF6347]">.AI</span>
              </span>
              <span className="hidden sm:block font-playwrite text-[10px] text-gray-500 dark:text-gray-400 -mt-0.5">
                proctored excellence
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          {token && user.role && (
            <>
              {user.role === 'student' && (
                <Link
                  to="/dashboard/student?tab=insights"
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-fredoka font-semibold transition-all group ${
                    isInsightsActive
                      ? 'bg-[#FF6347] text-white shadow-[0_4px_0_0_#c3361d]'
                      : 'tomato-btn-outline !py-2 !px-3.5'
                  }`}
                  title="Subject Insights & Suggestions"
                >
                  <Sparkles
                    size={15}
                    className={`transition-transform group-hover:scale-110 ${
                      isInsightsActive ? 'text-white' : 'text-[#FF6347]'
                    }`}
                  />
                  <span className="hidden sm:inline">Subject Insights</span>
                  <span className="sm:hidden inline">Insights</span>
                </Link>
              )}

              <div className="flex items-center gap-2.5 bg-gray-50 dark:bg-gray-900/70 border border-gray-200/90 dark:border-gray-700/80 py-1.5 px-3 rounded-xl">
                {user.profile_image ? (
                  <img
                    src={`${API_BASE_URL}${user.profile_image}`}
                    alt="Profile"
                    className="w-7 h-7 rounded-full object-cover border border-[#FF6347]/40"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop';
                    }}
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#FF6347]/15 flex items-center justify-center text-[#FF6347]">
                    {getRoleIcon()}
                  </div>
                )}
                <div className="text-left hidden sm:block">
                  <p className="font-josefin font-bold text-xs text-gray-900 dark:text-white leading-3">
                    {user.name}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 capitalize">
                    {user.role} {user.role === 'student' && `(${user.id})`}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="tomato-btn-outline !py-2 !px-3 text-xs hover:!text-red-600 dark:hover:!text-red-400"
              >
                <LogOut size={15} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
