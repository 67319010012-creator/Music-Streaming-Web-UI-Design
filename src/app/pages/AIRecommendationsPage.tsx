import { TopBar } from '../components/TopBar';
import { MusicCard } from '../components/MusicCard';
import { mockSongs } from '../data/mockData';
import { Sparkles, TrendingUp, Heart, Headphones } from 'lucide-react';

const aiCategories = [
  {
    id: 'discover',
    title: 'Discover Weekly',
    description: 'Fresh finds based on your taste',
    icon: Sparkles,
    songs: mockSongs.slice(0, 6)
  },
  {
    id: 'favorite',
    title: 'Favorite Mix',
    description: 'Songs we think you\'ll love',
    icon: Heart,
    songs: mockSongs.slice(3, 9)
  },
  {
    id: 'trending',
    title: 'Trending For You',
    description: 'Popular tracks matching your style',
    icon: TrendingUp,
    songs: mockSongs.slice(6, 12)
  }
];

export function AIRecommendationsPage() {
  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-3">
          <div className="relative">
            <Sparkles className="w-10 h-10 text-[#7B3FE4] drop-shadow-[0_0_12px_rgba(123,63,228,0.8)]" />
            <div className="absolute inset-0 animate-pulse">
              <Sparkles className="w-10 h-10 text-[#3CFF8F] opacity-50" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] bg-clip-text text-transparent">
            AI Recommended For You
          </h1>
        </div>
        <p className="text-[#B3B3C6] text-lg ml-14">
          Personalized picks based on your listening history and preferences
        </p>
      </div>

      {/* AI Stats Banner */}
      <div className="mb-12 bg-gradient-to-r from-[#7B3FE4]/20 via-[#3CFF8F]/10 to-[#7B3FE4]/20 rounded-2xl p-6 border border-[#7B3FE4]/30">
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Headphones className="w-6 h-6 text-[#7B3FE4]" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">2,847</p>
            <p className="text-[#B3B3C6] text-sm">Songs Analyzed</p>
          </div>
          <div className="text-center border-x border-white/10">
            <div className="flex items-center justify-center mb-2">
              <Sparkles className="w-6 h-6 text-[#3CFF8F]" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">94%</p>
            <p className="text-[#B3B3C6] text-sm">Match Accuracy</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Heart className="w-6 h-6 text-[#FF6B9D]" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">156</p>
            <p className="text-[#B3B3C6] text-sm">Liked Recommendations</p>
          </div>
        </div>
      </div>

      {/* AI Categories */}
      <div className="space-y-10">
        {aiCategories.map((category) => {
          const Icon = category.icon;
          return (
            <section key={category.id}>
              <div className="flex items-center gap-3 mb-6">
                <Icon className="w-6 h-6 text-[#7B3FE4]" />
                <div>
                  <h2 className="text-2xl font-semibold text-white">{category.title}</h2>
                  <p className="text-[#B3B3C6] text-sm">{category.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {category.songs.map((song) => (
                  <MusicCard
                    key={song.id}
                    title={song.title}
                    artist={song.artist}
                    coverUrl={song.coverUrl}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Feedback Section */}
      <div className="mt-12 bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] rounded-2xl p-6 border border-white/5 text-center">
        <Sparkles className="w-8 h-8 text-[#7B3FE4] mx-auto mb-3" />
        <h3 className="text-xl font-semibold text-white mb-2">Help Us Improve</h3>
        <p className="text-[#B3B3C6] mb-4">
          How are we doing with these recommendations?
        </p>
        <div className="flex items-center justify-center gap-3">
          <button className="px-6 py-2 rounded-lg bg-[#7B3FE4]/20 text-white hover:bg-[#7B3FE4] transition-all border border-[#7B3FE4]/30">
            👍 Great!
          </button>
          <button className="px-6 py-2 rounded-lg bg-white/5 text-[#B3B3C6] hover:bg-white/10 transition-all">
            👎 Not for me
          </button>
        </div>
      </div>
    </div>
  );
}
