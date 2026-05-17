import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Zap, Map, BookOpen, Trophy,
  Users, TrendingUp, ClipboardList, LogOut, X, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/skills', label: 'Skills', icon: Zap },
  { path: '/assessment', label: 'Assessment', icon: ClipboardList },
  { path: '/roadmap', label: 'Roadmap', icon: Map },
  { path: '/resources', label: 'Resources', icon: BookOpen },
  { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { path: '/community', label: 'Community', icon: Users },
  { path: '/progress', label: 'Progress', icon: TrendingUp },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar (slide-in) */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-60 bg-slate-900 border-r border-slate-800 z-40 flex flex-col lg:hidden"
          >
            <SidebarContent currentUser={currentUser} logout={logout} location={location} onClose={onClose} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (always visible) */}
      <aside className="hidden lg:flex lg:flex-col w-60 bg-slate-900 border-r border-slate-800 flex-shrink-0">
        <SidebarContent currentUser={currentUser} logout={logout} location={location} onClose={onClose} />
      </aside>
    </>
  );
};

const SidebarContent = ({ currentUser, logout, location, onClose }) => (
  <>
    {/* Logo */}
    <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg gradient-btn flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <span className="font-bold text-slate-100 text-base tracking-tight">NexEd</span>
      </div>
      <button
        onClick={onClose}
        className="p-1 rounded-md text-slate-500 hover:text-slate-300 transition-colors lg:hidden"
      >
        <X size={16} />
      </button>
    </div>

    {/* User mini-profile */}
    {currentUser && (
      <div className="px-4 py-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full gradient-btn flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
            {currentUser.avatar || currentUser.name?.charAt(0)}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-slate-200 truncate">{currentUser.name}</div>
            <div className="text-xs text-slate-500 truncate">{currentUser.selectedRole || 'No role selected'}</div>
          </div>
        </div>
      </div>
    )}

    {/* Navigation */}
    <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
      <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-2 mb-2">
        Navigation
      </div>
      {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          onClick={() => window.innerWidth < 1024 && onClose()}
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'active' : ''}`
          }
        >
          <Icon size={15} className="flex-shrink-0" />
          <span className="flex-1">{label}</span>
          {location.pathname === path && (
            <ChevronRight size={12} className="text-violet-400" />
          )}
        </NavLink>
      ))}
    </nav>

    {/* Footer */}
    <div className="px-3 py-4 border-t border-slate-800">
      <button
        onClick={logout}
        className="sidebar-link w-full text-red-400 hover:bg-red-500/10 hover:text-red-300"
      >
        <LogOut size={15} />
        <span>Sign Out</span>
      </button>
    </div>
  </>
);

export default Sidebar;
