// API service layer — proxy between UI components and data source
// For now, returns local mock data. In Phase 4, swap to real backend fetch.

import mockGames, { categories as mockCategories } from '../data/games';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function fetchJson(path) {
  const baseUrl = API_BASE.endsWith('/') ? API_BASE.slice(0, -1) : API_BASE;
  const url = `${baseUrl}${path}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText} (${url})`);
  return res.json();
}

export async function getGames() {
  try {
    const data = await fetchJson('/games');
    return data?.games ? data : mockGames;
  } catch {
    // Fallback to mock while backend is unavailable
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockGames), 300);
    });
  }
}

export async function getGameById(id) {
  try {
    const data = await fetchJson(`/games/${encodeURIComponent(id)}`);
    return data?.game ? data : data;
  } catch {
    // Fallback: find in mock by id
    const game = mockGames.find((g) => g.id === parseInt(id));
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!game) {
          reject(new Error('Game not found'));
        } else {
          resolve(game);
        }
      }, 200);
    });
  }
}

export async function getCategories() {
  try {
    const data = await fetchJson('/categories');
    return data?.categories ? data : mockCategories;
  } catch {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockCategories), 300);
    });
  }
}

export async function getGamesByCategory(slug) {
  const all = await getGames();
  return all.filter((g) => {
    const genreLower = (g.genre || '').toLowerCase();
    const slugLower = slug.toLowerCase();
    return genreLower.includes(slugLower);
  });
}
