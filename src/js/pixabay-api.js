import axios from 'axios';

const apiKey = import.meta.env.VITE_PIXABAY_API_KEY?.trim();
const cache = new Map();
const cacheTime = 24 * 60 * 60 * 1000;

export function getImagesByQuery(query) {
  if (!apiKey) {
    return Promise.reject(new Error('MISSING_API_KEY'));
  }

  const cached = cache.get(query);
  if (cached && Date.now() < cached.expiresAt) {
    return Promise.resolve(cached.data);
  }

  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key: apiKey,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
      timeout: 15000,
    })
    .then(({ data }) => {
      cache.set(query, { data, expiresAt: Date.now() + cacheTime });
      return data;
    });
}
