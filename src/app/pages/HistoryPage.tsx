import { TopBar } from '../components/TopBar';
import { mockSongs } from '../data/mockData';
import { Clock, Calendar } from 'lucide-react';

const historyData = [
  { date: '2026-02-24', label: 'Today', songs: mockSongs.slice(0, 4) },
  { date: '2026-02-23', label: 'Yesterday', songs: mockSongs.slice(4, 8) },
  { date: '2026-02-22', label: 'Feb 22', songs: mockSongs.slice(8, 12) }
];

export function HistoryPage() {
  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Clock className="w-8 h-8 text-[#7B3FE4]" />
          <h1 className="text-4xl font-bold text-white">Listening History</h1>
        </div>
        <p className="text-[#B3B3C6] text-lg">Your recently played tracks</p>
      </div>

      {/* History Timeline */}
      <div className="space-y-8">
        {historyData.map((day) => (
          <section key={day.date}>
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/10">
              <Calendar className="w-5 h-5 text-[#7B3FE4]" />
              <h2 className="text-xl font-semibold text-white">{day.label}</h2>
              <span className="text-[#6C6C80] text-sm">{day.date}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {day.songs.map((song) => (
                <div
                  key={song.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-gradient-to-br from-[#1E1E2F] to-[#0F1022] hover:from-[#7B3FE4]/10 hover:to-[#3CFF8F]/5 transition-all cursor-pointer border border-white/5 hover:border-[#7B3FE4]/30 hover:shadow-lg"
                >
                  <img
                    src={song.coverUrl}
                    alt={song.title}
                    className="w-16 h-16 rounded-lg object-cover shadow-md group-hover:shadow-xl transition-shadow"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-medium truncate group-hover:text-[#7B3FE4] transition-colors">
                      {song.title}
                    </h4>
                    <p className="text-[#B3B3C6] text-sm truncate">{song.artist}</p>
                    <p className="text-[#6C6C80] text-xs mt-1">{song.album}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-[#B3B3C6] text-sm">{song.duration}</span>
                    <div className="flex items-center gap-1 mt-1 text-[#6C6C80] text-xs">
                      <Clock className="w-3 h-3" />
                      <span>3 plays</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-8 flex justify-center">
        <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#7B3FE4]/20 to-[#3CFF8F]/20 text-white font-medium hover:from-[#7B3FE4] hover:to-[#3CFF8F] transition-all border border-[#7B3FE4]/30 hover:border-transparent hover:scale-105">
          Load More History
        </button>
      </div>
    </div>
  );
}
