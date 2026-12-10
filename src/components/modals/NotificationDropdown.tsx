import React from 'react';
import { Bell, CheckCircle2, Video, Users } from 'lucide-react';
import { useVideos } from '../../context/VideoContext';

interface NotificationDropdownProps {
  onClose: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onClose }) => {
  const { notifications, markNotificationRead } = useVideos();

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-red-500" />
          <span>Notifications</span>
        </h3>
        <span className="text-xs text-slate-400">{notifications.filter(n => !n.read).length} unread</span>
      </div>

      <div className="max-h-96 overflow-y-auto divide-y divide-slate-800/50">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">No notifications yet</div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              className={`p-4 hover:bg-slate-800/50 transition-colors cursor-pointer flex gap-3 ${
                notif.read ? 'opacity-60' : 'bg-red-600/5'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {notif.type === 'video' ? (
                  <div className="w-8 h-8 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center">
                    <Video className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-white">{notif.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{notif.message}</p>
                <span className="text-[10px] text-slate-500 mt-1 block">
                  {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              {!notif.read && (
                <button className="self-center p-1 text-red-500 hover:text-red-400">
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
