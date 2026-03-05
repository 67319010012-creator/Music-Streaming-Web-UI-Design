import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, MoreHorizontal } from 'lucide-react';
import { mockSongs } from '../data/mockData';

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(215); // 3:35 in seconds
  const [volume, setVolume] = useState(70);
  const [currentSong] = useState(mockSongs[0]);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, duration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = x / rect.width;
      setCurrentTime(percentage * duration);
    }
  };

  const progress = (currentTime / duration) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-r from-[#1C1F3A] via-[#0F1022] to-[#1C1F3A] border-t border-white/10 backdrop-blur-xl z-50">
      <div className="h-full max-w-[1440px] mx-auto px-6 flex items-center justify-between">
        {/* Left: Song Info */}
        <div className="flex items-center gap-4 w-80">
          <img
            src={currentSong.coverUrl}
            alt={currentSong.title}
            className="w-14 h-14 rounded-lg object-cover shadow-lg"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-medium truncate">{currentSong.title}</h4>
            <p className="text-[#B3B3C6] text-sm truncate">{currentSong.artist}</p>
          </div>
          <button className="text-[#B3B3C6] hover:text-[#7B3FE4] transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>

        {/* Center: Player Controls */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <button className="text-[#B3B3C6] hover:text-white transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-white hover:bg-[#7B3FE4] flex items-center justify-center transition-all hover:scale-105 shadow-lg group"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-[#0F1022] group-hover:text-white" />
              ) : (
                <Play className="w-5 h-5 text-[#0F1022] group-hover:text-white ml-0.5" />
              )}
            </button>
            
            <button className="text-[#B3B3C6] hover:text-white transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#B3B3C6] w-10 text-right">{formatTime(currentTime)}</span>
            <div
              ref={progressRef}
              onClick={handleProgressClick}
              className="flex-1 h-1.5 bg-[#1E1E2F] rounded-full cursor-pointer group"
            >
              <div
                className="h-full bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] rounded-full relative transition-all group-hover:h-2"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
              </div>
            </div>
            <span className="text-xs text-[#B3B3C6] w-10">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right: Volume & More */}
        <div className="flex items-center gap-4 w-80 justify-end">
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-[#B3B3C6]" />
            <div className="w-24 h-1.5 bg-[#1E1E2F] rounded-full group cursor-pointer">
              <div
                className="h-full bg-gradient-to-r from-[#7B3FE4] to-[#3CFF8F] rounded-full relative transition-all group-hover:h-2"
                style={{ width: `${volume}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg" />
              </div>
            </div>
          </div>
          <button className="text-[#B3B3C6] hover:text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
