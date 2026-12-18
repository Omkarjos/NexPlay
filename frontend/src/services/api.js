// API service layer — fetches from NexPlay backend

const API_BASE = 'http://localhost:5001/api';

async function fetchJson(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${API_BASE}${cleanPath}`);

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

// --- Games ---

export async function fetchGames() {
  try {
    const data = await fetchJson('/games');

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.games)) return data.games;

    return [];
  } catch (error) {
    console.warn('Using empty games array due to fetch error:', error.message);
    return [];
  }
}

export async function fetchGameById(id) {
  try {
    const data = await fetchJson(`/games/${encodeURIComponent(id)}`);

    if (data && (data.id || data._id || data.title)) {
      return data.game || data;
    }
  } catch (error) {
    console.warn('Could not fetch game by ID from backend:', error.message);
  }

  return null;
}

// --- Categories ---

export async function fetchCategories() {
  try {
    const data = await fetchJson('/games/categories');

    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.categories)) return data.categories;
    return [];
  } catch (error) {
    console.warn('Could not fetch categories:', error.message);
    return [];
  }
}

// --- Twitch Live Streams ---

export async function fetchTwitchStreams() {
  try {
    const data = await fetchJson('/twitch/live-streams');

    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.streams)) return data.streams;
    if (data && data.streams) return data.streams;

    return [];
  } catch (error) {
    console.warn('Could not fetch Twitch streams:', error.message);
    return [];
  }
}

// --- Gaming News ---

export async function fetchNews() {
  try {
    const data = await fetchJson('/news');

    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.articles)) return data.articles;
    if (data && data.articles) return data.articles;

    return [];
  } catch (error) {
    console.warn('Could not fetch news:', error.message);
    return [];
  }
}

// --- Legacy compatibility functions ---

export async function getGames() {
  const data = await fetchGames();
  return data || [];
}

export async function getGameById(id) {
  const game = await fetchGameById(id);
  return game || null;
}

export async function getCategories() {
  const data = await fetchCategories();
  return data || [];
}

export async function getGamesByCategory(slug) {
  const games = await getGames();
  const category = String(slug || '').toLowerCase();

  if (!category) return games;

  return games.filter((game) => {
    const genre = Array.isArray(game.genres)
      ? game.genres.join(' ')
      : game.genre || '';

    return genre.toLowerCase().includes(category);
  });
}
