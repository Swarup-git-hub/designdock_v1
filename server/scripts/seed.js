import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Asset from '../models/Asset.js';
import Clone from '../models/Clone.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/designdock';

const projects = [
  {
    title: "Netflix Clone",
    description: "A MERN-based Netflix-like UI for browsing and streaming demo content.",
    image: "https://i.imgur.com/8Km9tLL.png",
    demoUrl: "https://example.com/netflix-clone",
    githubUrl: "https://github.com/yourname/netflix-clone",
    techStack: ["React","Node.js","Express","MongoDB"],
    category: "clone"
  },
  {
    title: "Spotify Clone",
    description: "A simplified Spotify clone with playlists and audio previews.",
    image: "https://i.imgur.com/3G5ZQ0G.png",
    demoUrl: "https://example.com/spotify-clone",
    githubUrl: "https://github.com/yourname/spotify-clone",
    techStack: ["React","Node.js","Express","MongoDB"],
    category: "clone"
  },
  {
    title: "YouTube Clone",
    description: "A video browsing UI similar to YouTube for showcasing videos and channels.",
    image: "https://i.imgur.com/OV6wZ7s.png",
    demoUrl: "https://example.com/youtube-clone",
    githubUrl: "https://github.com/yourname/youtube-clone",
    techStack: ["React","Node.js","Express","MongoDB"],
    category: "clone"
  }
];

const assets = [
  {
    title: "Modern UI Kit - Dashboard Components",
    description: "A comprehensive UI kit with 50+ dashboard components including charts, tables, and forms.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    category: "ui-kits",
    tags: ["Free", "Responsive", "Dark Mode"],
    views: 1250,
    downloads: 340,
    isFree: true,
    price: 0,
    type: "ui-kit"
  },
  {
    title: "E-commerce Landing Page",
    description: "Beautiful landing page template perfect for e-commerce businesses with modern design.",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    category: "landing-pages",
    tags: ["Free", "E-commerce", "Modern"],
    views: 890,
    downloads: 210,
    isFree: true,
    price: 0,
    type: "template"
  },
  {
    title: "Social Media Post Templates",
    description: "Collection of 20 Instagram and Facebook post templates for social media marketing.",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
    category: "social-posts",
    tags: ["Free", "Social Media", "Marketing"],
    views: 2100,
    downloads: 580,
    isFree: true,
    price: 0,
    type: "template"
  },
  {
    title: "Professional Resume Template",
    description: "Clean and professional resume template with multiple layout options.",
    thumbnail: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=300&fit=crop",
    category: "resumes",
    tags: ["Free", "Professional", "PDF"],
    views: 1500,
    downloads: 420,
    isFree: true,
    price: 0,
    type: "template"
  },
  {
    title: "Email Newsletter Layout",
    description: "Responsive email template perfect for newsletters and marketing campaigns.",
    thumbnail: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&h=300&fit=crop",
    category: "email-layouts",
    tags: ["Free", "Email", "Responsive"],
    views: 750,
    downloads: 180,
    isFree: true,
    price: 0,
    type: "template"
  },
  {
    title: "Mobile App UI Components",
    description: "Complete set of mobile app UI components for iOS and Android design.",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
    category: "ui-kits",
    tags: ["Free", "Mobile", "iOS", "Android"],
    views: 1800,
    downloads: 450,
    isFree: true,
    price: 0,
    type: "ui-kit"
  }
];

const clones = [
  {
    title: "Netflix Clone",
    description: "Build a Netflix-like streaming platform with user authentication, video streaming, and recommendation system.",
    thumbnail: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400&h=300&fit=crop",
    techStack: ["React", "Node.js", "MongoDB", "JWT"],
    rating: 4.8,
    students: 1250,
    difficulty: "Intermediate",
    category: "streaming",
    setupGuide: "Complete setup guide with step-by-step instructions",
    features: ["User Authentication", "Video Streaming", "Recommendations", "Search"]
  },
  {
    title: "Instagram Clone",
    description: "Create a social media platform similar to Instagram with photo sharing, stories, and messaging.",
    thumbnail: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=400&h=300&fit=crop",
    techStack: ["React Native", "Firebase", "Redux"],
    rating: 4.6,
    students: 980,
    difficulty: "Advanced",
    category: "social",
    setupGuide: "Mobile app development guide with Firebase integration",
    features: ["Photo Sharing", "Stories", "Messaging", "Real-time Updates"]
  },
  {
    title: "Trello Clone",
    description: "Build a project management tool with drag-and-drop functionality and team collaboration features.",
    thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
    techStack: ["Vue.js", "Express", "PostgreSQL", "Socket.io"],
    rating: 4.7,
    students: 750,
    difficulty: "Intermediate",
    category: "productivity",
    setupGuide: "Full-stack development with real-time collaboration",
    features: ["Drag & Drop", "Team Collaboration", "Real-time Updates", "File Attachments"]
  },
  {
    title: "Spotify Clone",
    description: "Music streaming application with playlist management, search, and audio playback.",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    rating: 4.5,
    students: 1100,
    difficulty: "Intermediate",
    category: "music",
    setupGuide: "Modern web development with TypeScript and Prisma",
    features: ["Music Streaming", "Playlists", "Search", "Audio Controls"]
  },
  {
    title: "Zomato Clone",
    description: "Food delivery platform with restaurant listings, ordering system, and payment integration.",
    thumbnail: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
    techStack: ["React", "Node.js", "MongoDB", "Stripe"],
    rating: 4.4,
    students: 850,
    difficulty: "Advanced",
    category: "food",
    setupGuide: "E-commerce development with payment integration",
    features: ["Restaurant Listings", "Order Management", "Payment Gateway", "Delivery Tracking"]
  },
  {
    title: "WhatsApp Clone",
    description: "Real-time messaging application with group chats, file sharing, and voice messages.",
    thumbnail: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=400&h=300&fit=crop",
    techStack: ["React", "Socket.io", "Express", "MongoDB"],
    rating: 4.9,
    students: 1400,
    difficulty: "Advanced",
    category: "messaging",
    setupGuide: "Real-time communication with Socket.io",
    features: ["Real-time Messaging", "Group Chats", "File Sharing", "Voice Messages"]
  }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to', MONGO_URI);

  // Clear existing data
  await Project.deleteMany({});
  await Asset.deleteMany({});
  await Clone.deleteMany({});

  // Insert new data
  await Project.insertMany(projects);
  await Asset.insertMany(assets);
  await Clone.insertMany(clones);

  console.log('Seeded projects, assets, and clones.');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
