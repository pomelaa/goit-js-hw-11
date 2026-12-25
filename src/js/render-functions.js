import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');
const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});

// GLightbox підтримує HTML у підписах. Показуємо теги Pixabay як текст.
lightbox.on('slide_before_load', ({ slideConfig, trigger }) => {
  const caption = document.createElement('span');
  caption.textContent = trigger.dataset.description;
  slideConfig.description = caption.innerHTML;
});

export function createGallery(images) {
  const cards = images.map(
    ({
      webformatURL,
      largeImageURL,
      tags,
      likes,
      views,
      comments,
      downloads,
    }) => {
      const card = document.createElement('li');
      card.className = 'gallery-item';

      const link = document.createElement('a');
      link.className = 'gallery-link';
      link.href = largeImageURL;
      link.dataset.type = 'image';
      link.setAttribute('data-description', tags);

      const image = document.createElement('img');
      image.className = 'gallery-image';
      image.src = webformatURL;
      image.alt = tags;
      link.append(image);

      const stats = document.createElement('dl');
      stats.className = 'stats';
      stats.innerHTML = `
        <div><dt>Likes</dt><dd>${Number(likes)}</dd></div>
        <div><dt>Views</dt><dd>${Number(views)}</dd></div>
        <div><dt>Comments</dt><dd>${Number(comments)}</dd></div>
        <div><dt>Downloads</dt><dd>${Number(downloads)}</dd></div>
      `;

      card.append(link, stats);
      return card;
    }
  );

  gallery.append(...cards);
  lightbox.reload();
}

export function clearGallery() {
  gallery.replaceChildren();
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}
