import { TopBar } from '../components/TopBar';
import { MusicCard } from '../components/MusicCard';
import { mockSongs, genreStats } from '../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingUp } from 'lucide-react';

export function HomePage() {
  const recommendedSongs = mockSongs.slice(0, 6);

  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2">
          Welcome Back
        </h1>
        <p className="text-[#B3B3C6] text-lg">
          Here's what we picked for you today
        </p>
      </div>

      {/* Recommended For You */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">
            Recommended For You
          </h2>
          <button className="text-[#7B3FE4] hover:text-[#3CFF8F] transition-colors font-medium">
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {recommendedSongs.map((song) => (
            <MusicCard
              key={song.id}
              title={song.title}
              artist={song.artist}
              coverUrl={song.coverUrl}
            />
          ))}
        </div>
      </section>

      {/* Genre Statistics */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-[#7B3FE4]" />
          <h2 className="text-2xl font-semibold text-white">
            Your Listening Stats
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Genre Distribution Chart */}
          <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5">
            <h3 className="text-lg font-semibold text-white mb-4">Genre Distribution</h3>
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

          {/* Quick Stats */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-[#7B3FE4]/20 to-[#3CFF8F]/10 rounded-2xl p-6 border border-[#7B3FE4]/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#B3B3C6] text-sm mb-1">Total Songs Played</p>
                  <p className="text-4xl font-bold text-white">1,284</p>
                </div>
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#3CFF8F] flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5">
              <p className="text-[#B3B3C6] text-sm mb-3">Favorite Genres</p>
              <div className="space-y-3">
                {genreStats.slice(0, 3).map((genre) => (
                  <div key={genre.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: genre.color }}
                      />
                      <span className="text-white">{genre.name}</span>
                    </div>
                    <span className="text-[#B3B3C6]">{genre.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Played */}
      <section>
        <h2 className="text-2xl font-semibold text-white mb-6">
          Recently Played
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {mockSongs.slice(6, 12).map((song) => (
            <MusicCard
              key={song.id}
              title={song.title}
              artist={song.artist}
              coverUrl={song.coverUrl}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
