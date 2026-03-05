import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { MusicPlayer } from '../components/MusicPlayer';

export function RootLayout() {
  return (
    <div className="h-screen w-full bg-[#0F1022] flex overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto pb-24">
        <Outlet />
      </main>
      
      <MusicPlayer />
    </div>
  );
}
