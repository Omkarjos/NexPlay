const games = [
  {
    id: 'elden-ring',
    title: 'Elden Ring: Shadow of the Erdtree',
    slug: 'elden-ring-shadow-of-the-erdtree',
    genre: 'Action RPG',
    genres: ['Action', 'RPG', 'Adventure'],
    rating: 9.8,
    releaseDate: '2024-06-21',
    releaseYear: 2024,
    developer: 'FromSoftware Inc.',
    publisher: 'Bandai Namco Entertainment',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg',
    description: 'Guided by Empyrean Miquella, players are summoned to the Land of Shadow, a place obscured by the Erdtree where the goddess Marika first set foot. Unravel dark secrets and battle ferocious demigods.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/ss_9115b02660a5d487f54c25e839e995c64c7f078e.1920x1080.jpg',
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/ss_9115b02660a5d487f54c25e839e995c64c7f078e.1920x1080.jpg'
    ],
    isFeatured: true,
    isTrending: true,
    isPopular: true,
    price: '$39.99'
  },
  {
    id: 'cyberpunk-2077',
    title: 'Cyberpunk 2077: Phantom Liberty',
    slug: 'cyberpunk-2077-phantom-liberty',
    genre: 'RPG',
    genres: ['RPG', 'Action', 'Open World'],
    rating: 9.4,
    releaseDate: '2023-09-26',
    releaseYear: 2023,
    developer: 'CD PROJEKT RED',
    publisher: 'CD PROJEKT RED',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg',
    description: 'Phantom Liberty is a spy-thriller expansion for Cyberpunk 2077. Return as cyber-enhanced mercenary V, and embark on a high-stakes mission of espionage and survival inside the walled district of Dogtown.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/ss_1880949d03ef97486e90372df54724b17f54a856.1920x1080.jpg'
    ],
    isFeatured: true,
    isTrending: true,
    isPopular: true,
    price: '$29.99'
  },
  {
    id: 'black-myth-wukong',
    title: 'Black Myth: Wukong',
    slug: 'black-myth-wukong',
    genre: 'Action RPG',
    genres: ['Action', 'RPG', 'Adventure'],
    rating: 9.6,
    releaseDate: '2024-08-20',
    releaseYear: 2024,
    developer: 'Game Science',
    publisher: 'Game Science',
    platforms: ['PC', 'PlayStation 5'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900.jpg',
    description: 'An action RPG rooted in Chinese mythology. Venture forth as the Destined One to confront the perils and challenges ahead, uncovering the obscured truth beneath the veil of a glorious legend.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/ss_752a926343f87508933b94098934272186985474.1920x1080.jpg'
    ],
    isFeatured: true,
    isTrending: true,
    isPopular: true,
    price: '$59.99'
  },
  {
    id: 'forza-horizon-5',
    title: 'Forza Horizon 5',
    slug: 'forza-horizon-5',
    genre: 'Racing',
    genres: ['Racing', 'Sports', 'Open World'],
    rating: 9.3,
    releaseDate: '2021-11-09',
    releaseYear: 2021,
    developer: 'Playground Games',
    publisher: 'Xbox Game Studios',
    platforms: ['PC', 'Xbox Series X/S', 'Xbox One'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900.jpg',
    description: 'Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the worlds greatest cars.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/ss_2772714c6ca975f8487739f50e822081d6d6787c.1920x1080.jpg'
    ],
    isFeatured: false,
    isTrending: true,
    isPopular: true,
    price: '$59.99'
  },
  {
    id: 'god-of-war-ragnarok',
    title: 'God of War Ragnarök',
    slug: 'god-of-war-ragnarok',
    genre: 'Action',
    genres: ['Action', 'Adventure'],
    rating: 9.7,
    releaseDate: '2022-11-09',
    releaseYear: 2022,
    developer: 'Santa Monica Studio',
    publisher: 'PlayStation Publishing LLC',
    platforms: ['PC', 'PlayStation 5', 'PlayStation 4'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900.jpg',
    description: 'Kratos and Atreus embark on a mythic journey for answers before Ragnarök arrives. Together, father and son must put everything on the line as they journey to each of the Nine Realms.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/ss_96e85741f0212f91a50c82136e05f03932753a47.1920x1080.jpg'
    ],
    isFeatured: true,
    isTrending: false,
    isPopular: true,
    price: '$69.99'
  },
  {
    id: 'baldurs-gate-3',
    title: 'Baldurs Gate 3',
    slug: 'baldurs-gate-3',
    genre: 'RPG',
    genres: ['RPG', 'Strategy', 'Adventure'],
    rating: 9.9,
    releaseDate: '2023-08-03',
    releaseYear: 2023,
    developer: 'Larian Studios',
    publisher: 'Larian Studios',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S', 'macOS'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900.jpg',
    description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power. Unprecedented freedom of choice.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/ss_9e830e010a300062f4e04732688f24419f8546b3.1920x1080.jpg'
    ],
    isFeatured: true,
    isTrending: true,
    isPopular: true,
    price: '$59.99'
  },
  {
    id: 'valorant',
    title: 'Valorant',
    slug: 'valorant',
    genre: 'Action',
    genres: ['Action', 'Strategy', 'FPS'],
    rating: 9.0,
    releaseDate: '2020-06-02',
    releaseYear: 2020,
    developer: 'Riot Games',
    publisher: 'Riot Games',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S'],
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80',
    description: 'A 5v5 character-based tactical shooter where precise gunplay meets unique agent abilities. Blend your style and experience on a global, competitive stage.',
    screenshots: [
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: false,
    isTrending: true,
    isPopular: true,
    price: 'Free to Play'
  },
  {
    id: 'gta-vi',
    title: 'Grand Theft Auto VI',
    slug: 'grand-theft-auto-vi',
    genre: 'Action',
    genres: ['Action', 'Adventure', 'Open World'],
    rating: 9.9,
    releaseDate: '2025-11-15',
    releaseYear: 2025,
    developer: 'Rockstar Games',
    publisher: 'Rockstar Games',
    platforms: ['PlayStation 5', 'Xbox Series X/S'],
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80',
    description: 'Grand Theft Auto VI heads to the state of Leonida, home to the neon-soaked streets of Vice City and beyond in the biggest, most immersive evolution of the Grand Theft Auto series yet.',
    screenshots: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80'
    ],
    isFeatured: true,
    isTrending: true,
    isUpcoming: true,
    price: 'Coming Soon'
  },
  {
    id: 'ea-sports-fc-25',
    title: 'EA SPORTS FC 25',
    slug: 'ea-sports-fc-25',
    genre: 'Sports',
    genres: ['Sports', 'Simulation'],
    rating: 8.8,
    releaseDate: '2024-09-27',
    releaseYear: 2024,
    developer: 'EA Canada',
    publisher: 'Electronic Arts',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S', 'Nintendo Switch'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg',
    description: 'Team up with 5v5 Rush, a new way to play with friends in Football Ultimate Team, Clubs, and Kick-Off. Experience revolutionary tactical control with FC IQ.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/ss_4955b573663673756858e994e4125d0c0c66046e.1920x1080.jpg'
    ],
    isFeatured: false,
    isTrending: true,
    isPopular: true,
    price: '$69.99'
  },
  {
    id: 'civilization-vii',
    title: 'Sid Meiers Civilization VII',
    slug: 'sid-meiers-civilization-vii',
    genre: 'Strategy',
    genres: ['Strategy', 'Turn-Based'],
    rating: 9.5,
    releaseDate: '2025-02-11',
    releaseYear: 2025,
    developer: 'Firaxis Games',
    publisher: '2K Games',
    platforms: ['PC', 'PlayStation 5', 'Xbox Series X/S', 'Nintendo Switch'],
    coverImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295660/header.jpg',
    bannerImage: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295660/library_600x900.jpg',
    description: 'Rule as one of many visionary leaders from throughout history. Establish your civilization, construct cities, and expand your territory in pursuit of prosperity.',
    screenshots: [
      'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1295660/ss_f866b15805566c7476e3d7494e405e3f4932753a47.1920x1080.jpg'
    ],
    isFeatured: false,
    isTrending: false,
    isUpcoming: true,
    price: '$69.99'
  }
];

const categories = [
  {
    name: 'Action',
    slug: 'action',
    description: 'Fast-paced adrenaline, intense combat, and heroic showdowns',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    gameCount: 420
  },
  {
    name: 'RPG',
    slug: 'rpg',
    description: 'Immersive stories, deep character progression, and vast open worlds',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
    gameCount: 380
  },
  {
    name: 'Adventure',
    slug: 'adventure',
    description: 'Explore uncharted territories, solve mysteries, and live unforgettable tales',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    gameCount: 290
  },
  {
    name: 'Racing',
    slug: 'racing',
    description: 'High-speed supercars, tire smoke, and photorealistic track physics',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    gameCount: 165
  },
  {
    name: 'Strategy',
    slug: 'strategy',
    description: 'Grand empire builders, tactical masterminds, and turn-based warfare',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80',
    gameCount: 210
  },
  {
    name: 'Sports',
    slug: 'sports',
    description: 'Stadium anthems, championship dynasties, and competitive athletics',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    gameCount: 140
  }
];

module.exports = { games, categories };
