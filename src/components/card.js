export function createCard({ title, content, footer } = {}) {
  const card = document.createElement('article');
  card.className = 'card';

  if (title) {
    const h = document.createElement('h3');
    h.className = 'card__title';
    h.textContent = title;
    card.appendChild(h);
  }

  if (content) {
    const p = document.createElement('p');
    p.className = 'card__content';
    p.textContent = content;
    card.appendChild(p);
  }

  if (footer) {
    const f = document.createElement('div');
    f.className = 'card__footer';
    f.textContent = footer;
    card.appendChild(f);
  }

  return card;
}

