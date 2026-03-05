import { TopBar } from '../components/TopBar';
import { mockSongs } from '../data/mockData';
import { Play, Pause, MoreVertical } from 'lucide-react';
import { useState } from 'react';

export function QueuePage() {
  const [playingId, setPlayingId] = useState<string>('1');
  const nowPlaying = mockSongs[0];
  const upNext = mockSongs.slice(1, 8);

  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Queue</h1>
        <p className="text-[#B3B3C6] text-lg">Your current playback queue</p>
      </div>

      {/* Now Playing Section */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold text-white mb-6">Now Playing</h2>
        <div className="bg-gradient-to-br from-[#7B3FE4]/20 to-[#3CFF8F]/10 rounded-2xl p-6 border border-[#7B3FE4]/30 shadow-[0_0_40px_rgba(123,63,228,0.2)]">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={nowPlaying.coverUrl}
                alt={nowPlaying.title}
                className="w-32 h-32 rounded-xl object-cover shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#7B3FE4]/40 to-transparent rounded-xl" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">{nowPlaying.title}</h3>
              <p className="text-[#B3B3C6] text-lg mb-1">{nowPlaying.artist}</p>
              <p className="text-[#B3B3C6] text-sm">{nowPlaying.album}</p>
            </div>

            <div className="flex items-center gap-4">
              <button className="w-14 h-14 rounded-full bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                <Pause className="w-7 h-7 text-white" />
              </button>
              <span className="text-[#B3B3C6] font-medium">{nowPlaying.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Up Next Section */}
      <section>
        <h2 className="text-xl font-semibold text-white mb-6">Up Next</h2>
        <div className="space-y-2">
          {upNext.map((song, index) => (
            <div
              key={song.id}
              className="group flex items-center gap-4 p-3 rounded-xl hover:bg-[#1E1E2F] transition-all cursor-pointer border border-transparent hover:border-white/5"
            >
              <span className="text-[#6C6C80] font-medium w-6 text-center">
                {index + 1}
              </span>
              
              <img
                src={song.coverUrl}
                alt={song.title}
                className="w-12 h-12 rounded-lg object-cover"
              />

              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium truncate">{song.title}</h4>
                <p className="text-[#B3B3C6] text-sm truncate">{song.artist}</p>
              </div>

              <span className="text-[#B3B3C6] text-sm">{song.duration}</span>

              <button
                onClick={() => setPlayingId(song.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {playingId === song.id ? (
                  <Pause className="w-5 h-5 text-[#7B3FE4]" />
                ) : (
                  <Play className="w-5 h-5 text-[#7B3FE4]" />
                )}
              </button>

              <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-5 h-5 text-[#B3B3C6]" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
