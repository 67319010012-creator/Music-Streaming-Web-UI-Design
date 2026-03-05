import { Play } from 'lucide-react';

interface MusicCardProps {
  title: string;
  artist: string;
  coverUrl: string;
  onPlay?: () => void;
}

export function MusicCard({ title, artist, coverUrl, onPlay }: MusicCardProps) {
  return (
    <div className="group relative bg-gradient-to-b from-[#1E1E2F] to-[#0F1022] rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_40px_rgba(123,63,228,0.4)] border border-white/5 hover:border-[#7B3FE4]/30">
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <img
          src={coverUrl}
          alt={title}
          className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={onPlay}
            className="w-12 h-12 rounded-full bg-[#7B3FE4] flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <Play className="w-6 h-6 text-white ml-0.5" />
          </button>
        </div>
      </div>
      
      <h3 className="text-white font-medium truncate mb-1">{title}</h3>
      <p className="text-[#B3B3C6] text-sm truncate">{artist}</p>
    </div>
  );
}
