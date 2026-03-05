import { TopBar } from '../components/TopBar';
import { genreStats, listeningHistory } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { User, Music, Clock, TrendingUp, Award, Calendar } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      {/* Profile Header */}
      <div className="mb-12 bg-gradient-to-br from-[#7B3FE4]/20 to-[#3CFF8F]/10 rounded-2xl p-8 border border-[#7B3FE4]/30">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#3CFF8F] flex items-center justify-center shadow-2xl">
            <User className="w-12 h-12 text-white" />
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">Music Lover</h1>
            <p className="text-[#B3B3C6] mb-4">Premium Member since Jan 2024</p>
            
            <div className="flex items-center gap-6">
              <div>
                <p className="text-2xl font-bold text-white">1,284</p>
                <p className="text-[#B3B3C6] text-sm">Songs Played</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">156</p>
                <p className="text-[#B3B3C6] text-sm">Playlists</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">42h</p>
                <p className="text-[#B3B3C6] text-sm">This Month</p>
              </div>
            </div>
          </div>

          <button className="px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <Music className="w-8 h-8 text-[#7B3FE4]" />
            <span className="text-[#3CFF8F] text-sm font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">1,284</p>
          <p className="text-[#B3B3C6] text-sm">Total Songs</p>
        </div>

        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8 text-[#3CFF8F]" />
            <span className="text-[#3CFF8F] text-sm font-medium">+8%</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">234h</p>
          <p className="text-[#B3B3C6] text-sm">Listening Time</p>
        </div>

        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-[#FFD93D]" />
            <span className="text-[#3CFF8F] text-sm font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">Top 5%</p>
          <p className="text-[#B3B3C6] text-sm">Global Rank</p>
        </div>

        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <Award className="w-8 h-8 text-[#FF6B9D]" />
            <span className="text-[#3CFF8F] text-sm font-medium">12</span>
          </div>
          <p className="text-3xl font-bold text-white mb-1">28</p>
          <p className="text-[#B3B3C6] text-sm">Achievements</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Listening Activity */}
        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-5 h-5 text-[#7B3FE4]" />
            <h3 className="text-xl font-semibold text-white">Weekly Activity</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={listeningHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis 
                dataKey="date" 
                stroke="#6C6C80"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6C6C80"
                style={{ fontSize: '12px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E1E2F',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Bar 
                dataKey="hours" 
                fill="url(#colorGradient)" 
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7B3FE4" />
                  <stop offset="100%" stopColor="#3CFF8F" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Genre Distribution */}
        <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <Music className="w-5 h-5 text-[#7B3FE4]" />
            <h3 className="text-xl font-semibold text-white">Favorite Genres</h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={genreStats}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {genreStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E1E2F',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                wrapperStyle={{ color: '#B3B3C6' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Artists */}
      <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5">
        <h3 className="text-xl font-semibold text-white mb-6">Top Artists This Month</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Synthwave Artists', plays: 284, image: 'https://images.unsplash.com/photo-1677930074991-ebeeb1365f31?w=100' },
            { name: 'Digital Echo', plays: 192, image: 'https://images.unsplash.com/photo-1744390166851-82056c6552d0?w=100' },
            { name: 'MC Rhythm', plays: 156, image: 'https://images.unsplash.com/photo-1647220419119-316822d9d053?w=100' },
            { name: 'Thunder Band', plays: 145, image: 'https://images.unsplash.com/photo-1717978227391-fe68c7a9e02a?w=100' },
            { name: 'Bright Stars', plays: 132, image: 'https://images.unsplash.com/photo-1760931657876-116605bd9dee?w=100' },
            { name: 'Jazz Collective', plays: 128, image: 'https://images.unsplash.com/photo-1681148773098-1460911e25a4?w=100' }
          ].map((artist, index) => (
            <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer">
              <span className="text-[#7B3FE4] font-bold text-lg w-6">{index + 1}</span>
              <img
                src={artist.image}
                alt={artist.name}
                className="w-12 h-12 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium truncate">{artist.name}</h4>
                <p className="text-[#B3B3C6] text-sm">{artist.plays} plays</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
