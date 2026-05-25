let toastId = 0;

function createToast({ title, message, tone = 'info', duration = 3000, onClose } = {}) {
  const id = ++toastId;

  const toast = document.createElement('div');
  toast.className = `toast toast--${tone}`;
  toast.setAttribute('data-toast-id', String(id));

  const content = document.createElement('div');
  content.className = 'toast__content';

  const t = document.createElement('div');
  t.className = 'toast__title';
  t.textContent = title ?? '';

  const m = document.createElement('div');
  m.className = 'toast__message';
  m.textContent = message ?? '';

  content.appendChild(t);
  content.appendChild(m);

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'toast__close';
  close.setAttribute('aria-label', 'Close toast');
  close.textContent = '×';

  close.addEventListener('click', () => {
    toast.classList.add('toast--out');
    setTimeout(() => {
      toast.remove();
      onClose?.();
    }, 180);
  });

  toast.appendChild(content);
  toast.appendChild(close);

  // Auto close
  setTimeout(() => {
    toast.dispatchEvent(new CustomEvent('toast:autoclose', { detail: { id } }));
    close.click();
  }, duration);

  return toast;
}

export function createToastHost() {
  const host = document.createElement('div');
  host.className = 'toast-host';

  host.showToast = ({ title, message, tone = 'info', duration = 3000 } = {}) => {
    const toast = createToast({ title, message, tone, duration });
    host.appendChild(toast);
  };

  return host;
}

