import { createBrowserRouter } from 'react-router';
import { RootLayout } from './layouts/RootLayout';
import { HomePage } from './pages/HomePage';
import { PlaylistPage } from './pages/PlaylistPage';
import { QueuePage } from './pages/QueuePage';
import { HistoryPage } from './pages/HistoryPage';
import { AIRecommendationsPage } from './pages/AIRecommendationsPage';
import { ProfilePage } from './pages/ProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'playlist', Component: PlaylistPage },
      { path: 'queue', Component: QueuePage },
      { path: 'history', Component: HistoryPage },
      { path: 'ai-recommendations', Component: AIRecommendationsPage },
      { path: 'profile', Component: ProfilePage }
    ]
  }
]);
