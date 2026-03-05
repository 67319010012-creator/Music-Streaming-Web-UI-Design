// Mock data for music streaming app

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  genre: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  songCount: number;
  coverUrl: string;
}

export const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'Synthwave Artists',
    album: 'Electric Nights',
    duration: '3:45',
    coverUrl: 'https://images.unsplash.com/photo-1677930074991-ebeeb1365f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc3MTg3MDU1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Electronic'
  },
  {
    id: '2',
    title: 'Abstract Waves',
    artist: 'Digital Echo',
    album: 'Future Sounds',
    duration: '4:12',
    coverUrl: 'https://images.unsplash.com/photo-1744390166851-82056c6552d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzE5MDQxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Electronic'
  },
  {
    id: '3',
    title: 'Urban Flow',
    artist: 'MC Rhythm',
    album: 'Street Poetry',
    duration: '3:28',
    coverUrl: 'https://images.unsplash.com/photo-1647220419119-316822d9d053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBhcnRpc3R8ZW58MXx8fHwxNzcxOTA2MjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Hip-Hop'
  },
  {
    id: '4',
    title: 'Rock The Night',
    artist: 'Thunder Band',
    album: 'Live at Arena',
    duration: '5:03',
    coverUrl: 'https://images.unsplash.com/photo-1717978227391-fe68c7a9e02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwYmFuZCUyMGNvbmNlcnR8ZW58MXx8fHwxNzcxODYwOTk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Rock'
  },
  {
    id: '5',
    title: 'Colorful Pop',
    artist: 'Bright Stars',
    album: 'Summer Vibes',
    duration: '3:15',
    coverUrl: 'https://images.unsplash.com/photo-1760931657876-116605bd9dee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3AlMjBtdXNpYyUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MTkwNjI0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Pop'
  },
  {
    id: '6',
    title: 'Smooth Jazz',
    artist: 'Jazz Collective',
    album: 'Late Night Sessions',
    duration: '6:22',
    coverUrl: 'https://images.unsplash.com/photo-1681148773098-1460911e25a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWMlMjB2aW55bHxlbnwxfHx8fDE3NzE4OTY2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Jazz'
  },
  {
    id: '7',
    title: 'Chill Waves',
    artist: 'Ambient Sounds',
    album: 'Relaxation',
    duration: '4:44',
    coverUrl: 'https://images.unsplash.com/photo-1515388544247-1d0605806096?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsbCUyMG11c2ljJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MTkwNjI0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Chill'
  },
  {
    id: '8',
    title: 'Indie Vibes',
    artist: 'The Wanderers',
    album: 'Acoustic Dreams',
    duration: '3:56',
    coverUrl: 'https://images.unsplash.com/photo-1701696934148-83396d061968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpZSUyMG11c2ljJTIwYXJ0d29ya3xlbnwxfHx8fDE3NzE5MDYyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Indie'
  },
  {
    id: '9',
    title: 'Symphony No. 5',
    artist: 'Orchestra Ensemble',
    album: 'Classical Masters',
    duration: '8:15',
    coverUrl: 'https://images.unsplash.com/photo-1519683384663-c9b34271669a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBtdXNpYyUyMG9yY2hlc3RyYXxlbnwxfHx8fDE3NzE4ODg4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Classical'
  },
  {
    id: '10',
    title: 'Festival Lights',
    artist: 'Bass Drop',
    album: 'EDM Anthems',
    duration: '4:30',
    coverUrl: 'https://images.unsplash.com/photo-1549047266-8d18e5f0e064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZG0lMjBmZXN0aXZhbCUyMGxpZ2h0c3xlbnwxfHx8fDE3NzE5MDYyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'EDM'
  },
  {
    id: '11',
    title: 'Acoustic Soul',
    artist: 'Guitar Melody',
    album: 'Unplugged',
    duration: '3:38',
    coverUrl: 'https://images.unsplash.com/photo-1616620377931-9b22bc292ead?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY291c3RpYyUyMGd1aXRhciUyMG11c2ljaWFufGVufDF8fHx8MTc3MTgyMDc1NHww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Acoustic'
  },
  {
    id: '12',
    title: 'Midnight Drive',
    artist: 'Synthwave Artists',
    album: 'Retrowave',
    duration: '4:05',
    coverUrl: 'https://images.unsplash.com/photo-1677930074991-ebeeb1365f31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFsYnVtJTIwY292ZXIlMjBuZW9ufGVufDF8fHx8MTc3MTg3MDU1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    genre: 'Electronic'
  }
];

export const mockPlaylists: Playlist[] = [
  {
    id: 'p1',
    name: 'Daily Mix',
    description: 'Your personalized playlist for today',
    songCount: 50,
    coverUrl: 'https://images.unsplash.com/photo-1744390166851-82056c6552d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWMlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzE5MDQxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'p2',
    name: 'Workout Mix',
    description: 'High energy tracks to power your workout',
    songCount: 35,
    coverUrl: 'https://images.unsplash.com/photo-1549047266-8d18e5f0e064?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZG0lMjBmZXN0aXZhbCUyMGxpZ2h0c3xlbnwxfHx8fDE3NzE5MDYyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'p3',
    name: 'Chill Vibes',
    description: 'Relax and unwind with these chill tracks',
    songCount: 42,
    coverUrl: 'https://images.unsplash.com/photo-1515388544247-1d0605806096?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsbCUyMG11c2ljJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MTkwNjI0NXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'p4',
    name: 'Rock Classics',
    description: 'The greatest rock songs of all time',
    songCount: 60,
    coverUrl: 'https://images.unsplash.com/photo-1717978227391-fe68c7a9e02a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrJTIwYmFuZCUyMGNvbmNlcnR8ZW58MXx8fHwxNzcxODYwOTk1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'p5',
    name: 'Hip-Hop Hits',
    description: 'Top hip-hop tracks right now',
    songCount: 38,
    coverUrl: 'https://images.unsplash.com/photo-1647220419119-316822d9d053?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBhcnRpc3R8ZW58MXx8fHwxNzcxOTA2MjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 'p6',
    name: 'Jazz Cafe',
    description: 'Smooth jazz for a cozy atmosphere',
    songCount: 28,
    coverUrl: 'https://images.unsplash.com/photo-1681148773098-1460911e25a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWMlMjB2aW55bHxlbnwxfHx8fDE3NzE4OTY2MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export const genreStats = [
  { name: 'Pop', value: 28, color: '#3CFF8F' },
  { name: 'Rock', value: 22, color: '#4A90E2' },
  { name: 'Hip-Hop', value: 18, color: '#FFD93D' },
  { name: 'Electronic', value: 15, color: '#7B3FE4' },
  { name: 'Others', value: 17, color: '#FF6B9D' }
];

export const listeningHistory = [
  { date: 'Mon', hours: 2.5 },
  { date: 'Tue', hours: 3.2 },
  { date: 'Wed', hours: 1.8 },
  { date: 'Thu', hours: 4.1 },
  { date: 'Fri', hours: 3.5 },
  { date: 'Sat', hours: 5.2 },
  { date: 'Sun', hours: 4.8 }
];
