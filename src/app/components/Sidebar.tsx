import { Home, Music2, ListMusic, Clock, Sparkles, User } from 'lucide-react';
import { Link, useLocation } from 'react-router';

const menuItems = [
  { id: 'home', label: 'Home', icon: Home, path: '/' },
  { id: 'playlist', label: 'Playlist', icon: Music2, path: '/playlist' },
  { id: 'queue', label: 'Queue', icon: ListMusic, path: '/queue' },
  { id: 'history', label: 'History', icon: Clock, path: '/history' },
  { id: 'ai', label: 'AI Picks', icon: Sparkles, path: '/ai-recommendations' },
  { id: 'profile', label: 'Profile', icon: User, path: '/profile' }
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-60 h-full bg-gradient-to-b from-[#1C1F3A] to-[#0F1022] border-r border-white/5">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7B3FE4] to-[#3CFF8F] flex items-center justify-center">
            <Music2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] bg-clip-text text-transparent">
            MusicStream
          </span>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group ${
                  isActive
                    ? 'bg-[#7B3FE4]/20 text-white shadow-[0_0_20px_rgba(123,63,228,0.3)]'
                    : 'text-[#B3B3C6] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon 
                  className={`w-5 h-5 transition-all ${
                    isActive 
                      ? 'text-[#7B3FE4] drop-shadow-[0_0_8px_rgba(123,63,228,0.8)]' 
                      : 'group-hover:text-[#7B3FE4]'
                  }`} 
                />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
