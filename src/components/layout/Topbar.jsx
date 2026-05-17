import { useState } from 'react';
import { Bell, Menu, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { formatDistanceToNow } from 'date-fns';

const Topbar = ({ onMenuClick, title }) => {
  const { notifications, markAllNotificationsRead } = useApp();
  const { currentUser } = useAuth();
  const [showNotifs, setShowNotifs] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleNotifClick = () => {
    setShowNotifs(!showNotifs);
    if (!showNotifs) markAllNotificationsRead();
  };

  return (
    <header className="h-14 bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 flex items-center justify-between px-4 sticky top-0 z-20">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors lg:hidden"
        >
          <Menu size={18} />
        </button>
        <h1 className="text-base font-semibold text-slate-100 hidden sm:block">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 relative">
        {/* Notifications */}
        <button
          onClick={handleNotifClick}
          className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <Bell size={17} />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-violet-500 rounded-full" />
          )}
        </button>

        {/* Notification Panel */}
        <AnimatePresence>
          {showNotifs && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-10 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-50 overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-slate-700">
                <h3 className="text-sm font-semibold text-slate-200">Notifications</h3>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-sm text-slate-500">No notifications yet</div>
                ) : (
                  notifications.slice(0, 10).map((n) => (
                    <div key={n.id} className="px-4 py-3 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                      <p className="text-sm text-slate-300">{n.message}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Avatar */}
        {currentUser && (
          <div className="w-8 h-8 rounded-full gradient-btn flex items-center justify-center text-white text-sm font-semibold">
            {currentUser.avatar || currentUser.name?.charAt(0)}
          </div>
        )}
      </div>
    </header>
  );
};

export default Topbar;
