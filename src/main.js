import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import { getImagesByQuery } from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const input = form.elements['search-text'];
const suggestions = document.querySelector('.suggestions');
let latestSearch = 0;

suggestions.addEventListener('click', event => {
  if (!event.target.matches('button')) return;
  input.value = event.target.textContent;
  form.requestSubmit();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const query = input.value.trim();
  iziToast.destroy();

  if (!query) {
    input.value = '';
    input.focus();
    iziToast.warning({
      message: 'Please enter a search term.',
      position: 'topRight',
    });
    return;
  }

  // Повільніша відповідь попереднього запиту не повинна змінювати нову галерею.
  const searchId = ++latestSearch;
  input.value = query;
  clearGallery();
  showLoader();

  getImagesByQuery(query)
    .then(data => {
      if (searchId !== latestSearch) return;

      if (data.hits.length === 0) {
        iziToast.error({
          message:
            'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight',
        });
        return;
      }

      createGallery(data.hits);
    })
    .catch(error => {
      if (searchId !== latestSearch) return;

      let message = 'Could not load images. Please try again.';
      if (error.message === 'MISSING_API_KEY') {
        message =
          'Pixabay API key is missing. Set VITE_PIXABAY_API_KEY and rebuild the app.';
      } else if (error.response?.status === 429) {
        message = 'Too many requests. Please try again in a minute.';
      }

      iziToast.error({ message, position: 'topRight' });
    })
    .finally(() => {
      if (searchId === latestSearch) hideLoader();
    });
});
