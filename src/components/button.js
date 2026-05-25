export function createButton({ label, variant = 'primary', onClick } = {}) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `btn btn--${variant}`;
  btn.textContent = label;
  if (onClick) btn.addEventListener('click', onClick);
  return btn;
}

