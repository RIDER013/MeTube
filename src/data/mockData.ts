import { Channel, Video, Comment, NotificationItem, WatchRoom } from '../types';

export const MOCK_CHANNELS: Channel[] = [
  {
    id: 'ch-1',
    user_id: 'usr-1',
    name: 'NeuralCraft Studio',
    handle: '@neuralcraft',
    description: 'Exploring the frontiers of generative artificial intelligence, neural rendering, and immersive spatial computing.',
    banner_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    subscribers_count: 142500,
    verified: true,
    created_at: '2024-01-15T00:00:00Z',
  },
  {
    id: 'ch-2',
    user_id: 'usr-2',
    name: 'Apex Velocity',
    handle: '@apexvelocity',
    description: 'High-performance automotive builds, track testing, and supercar engineering breakdown.',
    banner_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    subscribers_count: 890000,
    verified: true,
    created_at: '2023-05-20T00:00:00Z',
  },
  {
    id: 'ch-3',
    user_id: 'usr-3',
    name: 'Culinary Alchemy',
    handle: '@culinaryalchemy',
    description: 'Mastering modern gastronomy, fermentation science, and artisan sourdough techniques.',
    banner_url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    subscribers_count: 45200,
    verified: false,
    created_at: '2024-03-10T00:00:00Z',
  },
  {
    id: 'ch-4',
    user_id: 'usr-4',
    name: 'CodeCraft Academy',
    handle: '@codecraft',
    description: 'Deep dives into systems architecture, TypeScript design patterns, and high-performance WebGL shaders.',
    banner_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
    subscribers_count: 310000,
    verified: true,
    created_at: '2022-11-01T00:00:00Z',
  }
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: 'vid-1',
    channel_id: 'ch-1',
    channel: MOCK_CHANNELS[0],
    title: 'Building Next-Gen Neural Interfaces with WebGPU & TypeScript',
    description: 'In this comprehensive masterclass, we explore how to harness WebGPU compute shaders for real-time neural particle simulations directly in the browser. Complete with GitHub starter templates and performance optimization tips.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    duration: 842,
    duration_formatted: '14:02',
    views_count: 84200,
    likes_count: 6200,
    dislikes_count: 41,
    category: 'Technology',
    tags: ['WebGPU', 'TypeScript', 'AI', 'Graphics'],
    visibility: 'public',
    is_short: false,
    chapters: [
      { id: 'c-1', title: 'Introduction & WebGPU Pipeline', start_seconds: 0 },
      { id: 'c-2', title: 'Writing Compute Shaders', start_seconds: 180 },
      { id: 'c-3', title: 'Rendering Neural Particles', start_seconds: 420 },
      { id: 'c-4', title: 'Performance Benchmarks & Q&A', start_seconds: 700 }
    ],
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'vid-2',
    channel_id: 'ch-2',
    channel: MOCK_CHANNELS[1],
    title: 'Pushing a Twin-Turbo V8 to 1,000 Horsepower on the Dyno',
    description: 'We tear down a legendary 4.0L twin-turbo V8 engine, upgrade the intercoolers and fuel injection rails, and tune the ECU on our chassis dynamometer.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
    duration: 1210,
    duration_formatted: '20:10',
    views_count: 341000,
    likes_count: 28400,
    dislikes_count: 120,
    category: 'Automotive',
    tags: ['Supercar', 'Engine', 'Dyno', 'Racing'],
    visibility: 'public',
    is_short: false,
    chapters: [
      { id: 'c-21', title: 'Engine Teardown & Inspection', start_seconds: 0 },
      { id: 'c-22', title: 'Upgrading Turbos & Fuel Rails', start_seconds: 350 },
      { id: 'c-23', title: 'Dyno Tuning Run #1 (850 HP)', start_seconds: 780 },
      { id: 'c-24', title: 'Final Pull: 1,000 HP Achieved!', start_seconds: 1050 }
    ],
    created_at: '2026-12-05T14:30:00Z',
  },
  {
    id: 'vid-3',
    channel_id: 'ch-3',
    channel: MOCK_CHANNELS[2],
    title: 'The Science of 72-Hour Fermented Artisan Sourdough',
    description: 'Unlock the secrets of high-hydration cold fermentation, exact gluten window development, and scoring techniques for museum-quality sourdough loaves.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80',
    duration: 540,
    duration_formatted: '09:00',
    views_count: 19500,
    likes_count: 1820,
    dislikes_count: 12,
    category: 'Cooking',
    tags: ['Baking', 'Sourdough', 'Fermentation'],
    visibility: 'public',
    is_short: false,
    chapters: [
      { id: 'c-31', title: 'Levain Prep & Feeding', start_seconds: 0 },
      { id: 'c-32', title: 'Bulk Fermentation & Stretch Folds', start_seconds: 160 },
      { id: 'c-33', title: 'Shaping & Cold Retardation', start_seconds: 320 },
      { id: 'c-34', title: 'Baking in a Cast Iron Dutch Oven', start_seconds: 450 }
    ],
    created_at: '2026-11-28T08:15:00Z',
  },
  {
    id: 'vid-4',
    channel_id: 'ch-4',
    channel: MOCK_CHANNELS[3],
    title: 'Clean Architecture in TypeScript: Beyond the Basics',
    description: 'Learn how to structure enterprise React and Node.js applications with domain-driven design, repository patterns, and strict dependency injection.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    duration: 985,
    duration_formatted: '16:25',
    views_count: 52100,
    likes_count: 4300,
    dislikes_count: 22,
    category: 'Coding',
    tags: ['TypeScript', 'Architecture', 'CleanCode', 'React'],
    visibility: 'public',
    is_short: false,
    chapters: [
      { id: 'c-41', title: 'The Problem with Spaghetti Code', start_seconds: 0 },
      { id: 'c-42', title: 'Domain Layers & Entities', start_seconds: 210 },
      { id: 'c-43', title: 'Dependency Inversion Principle', start_seconds: 540 },
      { id: 'c-44', title: 'Testing Domain Services', start_seconds: 800 }
    ],
    created_at: '2026-12-03T18:00:00Z',
  },
  {
    id: 'vid-5',
    channel_id: 'ch-1',
    channel: MOCK_CHANNELS[0],
    title: 'Quick AI Prompt Engineering Trick for Clean Code',
    description: 'Boost your developer productivity instantly with this simple chain-of-thought prompting structure.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
    duration: 52,
    duration_formatted: '00:52',
    views_count: 128000,
    likes_count: 14200,
    dislikes_count: 90,
    category: 'Technology',
    tags: ['AI', 'Shorts', 'Productivity'],
    visibility: 'public',
    is_short: true,
    created_at: '2026-12-06T12:00:00Z',
  },
  {
    id: 'vid-6',
    channel_id: 'ch-2',
    channel: MOCK_CHANNELS[1],
    title: 'Launch Control Sound Check in 4K',
    description: 'Listen to the pure acoustic symphony of a 4.0L twin-turbo flat-plane V8 launching from 0 to 60 mph in 2.6 seconds.',
    video_url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    thumbnail_url: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=800&auto=format&fit=crop&q=80',
    duration: 45,
    duration_formatted: '00:45',
    views_count: 450000,
    likes_count: 52000,
    dislikes_count: 310,
    category: 'Automotive',
    tags: ['Supercar', 'Sound', 'Shorts'],
    visibility: 'public',
    is_short: true,
    created_at: '2026-12-07T15:00:00Z',
  }
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: 'com-1',
    video_id: 'vid-1',
    user_id: 'usr-2',
    user: {
      id: 'usr-2',
      username: 'ApexDriver',
      email: 'apex@metube.com',
      avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      created_at: '2023-01-01T00:00:00Z'
    },
    content: 'This compute shader explanation at 3:18 completely clarified how to bind GPU buffers without memory leaks!',
    timestamp_seconds: 198,
    likes_count: 342,
    created_at: '2026-12-02T11:20:00Z'
  },
  {
    id: 'com-2',
    video_id: 'vid-1',
    user_id: 'usr-4',
    user: {
      id: 'usr-4',
      username: 'CodeNinja',
      email: 'ninja@metube.com',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      created_at: '2023-01-01T00:00:00Z'
    },
    content: 'Amazing video! Could you do a follow-up on ray marching in WebGPU?',
    timestamp_seconds: 425,
    likes_count: 89,
    created_at: '2026-12-02T14:00:00Z'
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    user_id: 'usr-me',
    title: 'New video from NeuralCraft Studio',
    message: 'NeuralCraft Studio uploaded: Building Next-Gen Neural Interfaces',
    type: 'video',
    link_id: 'vid-1',
    read: false,
    created_at: '2026-12-08T09:00:00Z'
  },
  {
    id: 'notif-2',
    user_id: 'usr-me',
    title: 'New Subscriber',
    message: 'Apex Velocity subscribed to your channel!',
    type: 'subscription',
    read: false,
    created_at: '2026-12-07T18:30:00Z'
  }
];

export const MOCK_ROOMS: WatchRoom[] = [
  {
    id: 'room-1',
    code: 'METUBE-8821',
    title: 'Late Night WebGPU & Shaders Watch Party',
    host_id: 'usr-1',
    host_name: 'NeuralCraft Studio',
    video_id: 'vid-1',
    video: MOCK_VIDEOS[0],
    current_time: 145,
    is_playing: true,
    participants: [
      { id: 'usr-1', name: 'NeuralCraft Studio', avatar: MOCK_CHANNELS[0].avatar_url },
      { id: 'usr-2', name: 'ApexDriver', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80' },
      { id: 'usr-3', name: 'ChefMaria', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80' }
    ],
    messages: [
      { id: 'm-1', user_name: 'ApexDriver', text: 'Hey everyone! Excited for this compute shader breakdown.', time: '10:15 PM' },
      { id: 'm-2', user_name: 'ChefMaria', text: 'That intro animation was butter smooth!', time: '10:16 PM' }
    ],
    created_at: '2026-12-08T22:00:00Z'
  }
];
