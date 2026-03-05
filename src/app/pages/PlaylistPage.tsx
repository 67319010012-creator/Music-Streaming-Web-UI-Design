import { TopBar } from '../components/TopBar';
import { mockPlaylists } from '../data/mockData';
import { Music2, Plus } from 'lucide-react';

export function PlaylistPage() {
  return (
    <div className="p-8 max-w-[1200px]">
      <TopBar />

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Your Playlists</h1>
        <p className="text-[#B3B3C6] text-lg">
          Manage and organize your music collections
        </p>
      </div>

      {/* Create New Playlist Button */}
      <button className="mb-8 w-full max-w-sm bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] rounded-2xl p-6 hover:scale-105 transition-transform shadow-lg hover:shadow-[0_10px_40px_rgba(123,63,228,0.5)]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Plus className="w-6 h-6 text-white" />
          </div>
          <div className="text-left">
            <h3 className="text-white font-semibold text-lg">Create New Playlist</h3>
            <p className="text-white/80 text-sm">Start a new collection</p>
          </div>
        </div>
      </button>

      {/* Playlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockPlaylists.map((playlist) => (
          <div
            key={playlist.id}
            className="group bg-gradient-to-b from-[#1E1E2F] to-[#0F1022] rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_40px_rgba(123,63,228,0.4)] border border-white/5 hover:border-[#7B3FE4]/30"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={playlist.coverUrl}
                alt={playlist.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white font-bold text-xl mb-1">{playlist.name}</h3>
                <div className="flex items-center gap-2 text-[#B3B3C6] text-sm">
                  <Music2 className="w-4 h-4" />
                  <span>{playlist.songCount} songs</span>
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-[#B3B3C6] text-sm">{playlist.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
