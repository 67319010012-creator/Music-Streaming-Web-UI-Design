import { Search, User } from 'lucide-react';

export function TopBar() {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="relative w-[500px]">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6C6C80]" />
        <input
          type="text"
          placeholder="Search Music..."
          className="w-full h-11 pl-12 pr-4 bg-[#1E1E2F] rounded-full text-white placeholder:text-[#6C6C80] focus:outline-none focus:ring-2 focus:ring-[#7B3FE4]/50 transition-all"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#7B3FE4] to-[#3CFF8F] flex items-center justify-center cursor-pointer hover:scale-105 transition-transform">
          <User className="w-5 h-5 text-white" />
        </div>
      </div>
    </div>
  );
}
