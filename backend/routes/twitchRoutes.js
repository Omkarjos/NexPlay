const express = require('express');
const axios = require('axios');
const router = express.Router();

const TWITCH_CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const TWITCH_ACCESS_TOKEN = process.env.TWITCH_ACCESS_TOKEN;

const curatedStreams = [
  {
    id: 'stream-1',
    user_name: 'Shroud',
    user_login: 'shroud',
    game_name: 'Valorant',
    title: 'VCT Radiant Rank 1 Grind | Drop in for vibes & insane clutches!',
    viewer_count: 38450,
    started_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    thumbnail_url: 'https://static-cdn.jtvnw.net/previews-ttv/live_user_shroud-440x248.jpg',
    avatar: 'https://static-cdn.jtvnw.net/jtv_user_pictures/shroud-profile_image-830114f7756f705e-300x300.png',
    is_live: true,
    tags: ['FPS', 'Ranked', 'English', 'Esports']
  },
  {
    id: 'stream-2',
    user_name: 'Tarik',
    user_login: 'tarik',
    game_name: 'Valorant',
    title: 'CO-STREAMING VCT MASTERS TOKYO | PRO PLAYER REACTS',
    viewer_count: 52120,
    started_at: new Date(Date.now() - 3600000 * 4).toISOString(),
    thumbnail_url: 'https://static-cdn.jtvnw.net/previews-ttv/live_user_tarik-440x248.jpg',
    avatar: 'https://static-cdn.jtvnw.net/jtv_user_pictures/tarik-profile_image-06d203be4442657d-300x300.png',
    is_live: true,
    tags: ['Co-Stream', 'VCT', 'Funny']
  },
  {
    id: 'stream-3',
    user_name: 'Caedrel',
    user_login: 'caedrel',
    game_name: 'League of Legends',
    title: 'WORLDS SEASON 2026 ANALYST DESK & CHALLENGER SOLOQ',
    viewer_count: 41800,
    started_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    thumbnail_url: 'https://static-cdn.jtvnw.net/previews-ttv/live_user_caedrel-440x248.jpg',
    avatar: 'https://static-cdn.jtvnw.net/jtv_user_pictures/caedrel-profile_image-0453f65620958e8a-300x300.png',
    is_live: true,
    tags: ['LoL', 'Korean Bootcamp', 'EUW']
  },
  {
    id: 'stream-4',
    user_name: 'LIRIK',
    user_login: 'lirik',
    game_name: 'Elden Ring',
    title: 'Blind Run DLC No Summons Colossal Greatsword Build Day 2',
    viewer_count: 24700,
    started_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    thumbnail_url: 'https://static-cdn.jtvnw.net/previews-ttv/live_user_lirik-440x248.jpg',
    avatar: 'https://static-cdn.jtvnw.net/jtv_user_pictures/lirik-profile_image-644781446f2e82f5-300x300.png',
    is_live: true,
    tags: ['RPG', 'Souls', 'Hardcore']
  },
  {
    id: 'stream-5',
    user_name: 'Ninja',
    user_login: 'ninja',
    game_name: 'Fortnite',
    title: 'OG FORTNITE SEASON IS BACK! | CODE NINJA',
    viewer_count: 22300,
    started_at: new Date(Date.now() - 3600000 * 1).toISOString(),
    thumbnail_url: 'https://static-cdn.jtvnw.net/previews-ttv/live_user_ninja-440x248.jpg',
    avatar: 'https://static-cdn.jtvnw.net/jtv_user_pictures/ninja-profile_image-97f26487e41f1737-300x300.png',
    is_live: true,
    tags: ['Fortnite', 'OG', 'Memes']
  },
  {
    id: 'stream-6',
    user_name: 'SuperFastGamer',
    user_login: 'superfast',
    game_name: 'Forza Horizon 5',
    title: 'Wheel & Pedal Simulator Hot Laps + Mexico Canyon Cruising',
    viewer_count: 9800,
    started_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    thumbnail_url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=640&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    is_live: true,
    tags: ['Sim Racing', 'Wheel', '4K60']
  }
];

// GET /api/twitch/live-streams
router.get('/live-streams', async (req, res) => {
  // If actual Twitch credentials are provided, attempt real Twitch API fetch
  if (TWITCH_CLIENT_ID && TWITCH_ACCESS_TOKEN) {
    try {
      const response = await axios.get('https://api.twitch.tv/helix/streams', {
        params: { first: 8 },
        headers: {
          'Client-ID': TWITCH_CLIENT_ID,
          'Authorization': `Bearer ${TWITCH_ACCESS_TOKEN}`
        },
        timeout: 4000
      });
      if (response.data && response.data.data && response.data.data.length > 0) {
        return res.json({
          streams: response.data.data,
          source: 'Twitch API (Live)'
        });
      }
    } catch (err) {
      console.warn('Twitch API request failed, falling back to curated streams:', err.message);
    }
  }

  // Graceful fallback to rich curated live gaming streams
  res.json({
    streams: curatedStreams,
    source: 'NexPlay Live Streams'
  });
});

module.exports = router;
