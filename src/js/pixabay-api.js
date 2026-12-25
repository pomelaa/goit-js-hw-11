import axios from 'axios';

const cache = new Map();
const cacheTime = 24 * 60 * 60 * 1000;

export function getImagesByQuery(query) {
  const cached = cache.get(query);
  if (cached && Date.now() < cached.expiresAt) {
    return Promise.resolve(cached.data);
  }

  return axios
    .get('https://pixabay.com/api/', {
      params: {
        key: '59268213-c575a079f3309246a432a4648',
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
