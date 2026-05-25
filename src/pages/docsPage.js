import { createButton } from '../components/button.js';
import { createCard } from '../components/card.js';
import { createInput } from '../components/input.js';
import { createToastHost } from '../components/toast.js';

export function renderDocs(root) {
  const toastHost = createToastHost();
  root.appendChild(toastHost);

  const header = document.createElement('header');
  header.className = 'docs-header';
  header.innerHTML = `
    <div class="container">
      <h1>Component Library</h1>
      <p>Buttons, Cards, Inputs, Toasts + documentation page.</p>
    </div>
  `;

  const nav = document.createElement('nav');
  nav.className = 'docs-nav';
  nav.innerHTML = `
    <div class="container docs-nav-inner">
      <a href="#buttons">Buttons</a>
      <a href="#cards">Cards</a>
      <a href="#inputs">Inputs</a>
      <a href="#toasts">Toasts</a>
    </div>
  `;

  const container = document.createElement('main');
  container.className = 'container docs-main';

  const buttonsSection = document.createElement('section');
  buttonsSection.id = 'buttons';
  buttonsSection.className = 'docs-section';
  buttonsSection.innerHTML = `<h2>Buttons</h2><p>Basic button styles and variants.</p>`;

  const btnRow = document.createElement('div');
  btnRow.className = 'demo-row';
  btnRow.appendChild(createButton({ label: 'Primary', variant: 'primary' }));
  btnRow.appendChild(createButton({ label: 'Secondary', variant: 'secondary' }));
  btnRow.appendChild(createButton({ label: 'Outline', variant: 'outline' }));
  btnRow.appendChild(createButton({ label: 'Danger', variant: 'danger' }));

  const btnWithToast = createButton({
    label: 'Show Toast',
    variant: 'primary',
    onClick: () => toastHost.showToast({ title: 'Hello', message: 'This is a toast from the component library.' }),
  });
  btnWithToast.classList.add('demo-row-item');

  buttonsSection.appendChild(btnRow);
  buttonsSection.appendChild(btnWithToast);

  const cardsSection = document.createElement('section');
  cardsSection.id = 'cards';
  cardsSection.className = 'docs-section';
  cardsSection.innerHTML = `<h2>Cards</h2><p>Reusable card container.</p>`;

  const cardsGrid = document.createElement('div');
  cardsGrid.className = 'grid-3';
  cardsGrid.appendChild(createCard({
    title: 'Card Title',
    content: 'Card content goes here. It supports text and can be extended for richer layouts.',
    footer: 'Footer',
  }));
  cardsGrid.appendChild(createCard({
    title: 'Another Card',
    content: 'A second card example for layout and typography.',
    footer: 'Footer',
  }));
  cardsGrid.appendChild(createCard({
    title: 'Third Card',
    content: 'Cards are built with consistent spacing and borders.',
  }));

  cardsSection.appendChild(cardsGrid);

  const inputsSection = document.createElement('section');
  inputsSection.id = 'inputs';
  inputsSection.className = 'docs-section';
  inputsSection.innerHTML = `<h2>Inputs</h2><p>Text input with label and helper text.</p>`;

  const form = document.createElement('div');
  form.className = 'form-demo';
  form.appendChild(createInput({
    id: 'name',
    label: 'Name',
    placeholder: 'Enter your name',
    helperText: 'This field is optional for demo purposes.',
  }));

  const inputRow = document.createElement('div');
  inputRow.className = 'demo-row';

  inputRow.appendChild(createInput({
    id: 'email',
    label: 'Email',
    placeholder: 'name@example.com',
    type: 'email',
  }));

  inputRow.appendChild(createInput({
    id: 'password',
    label: 'Password',
    placeholder: '••••••••',
    type: 'password',
  }));

  form.appendChild(inputRow);

  inputsSection.appendChild(form);

  const toastsSection = document.createElement('section');
  toastsSection.id = 'toasts';
  toastsSection.className = 'docs-section';
  toastsSection.innerHTML = `<h2>Toasts</h2><p>Lightweight notifications.</p>`;

  const toastControls = document.createElement('div');
  toastControls.className = 'demo-row';
  toastControls.appendChild(
    createButton({
      label: 'Success Toast',
      variant: 'secondary',
      onClick: () => toastHost.showToast({ title: 'Success', message: 'Operation completed successfully.', tone: 'success' }),
    })
  );
  toastControls.appendChild(
    createButton({
      label: 'Error Toast',
      variant: 'danger',
      onClick: () => toastHost.showToast({ title: 'Error', message: 'Something went wrong.', tone: 'danger' }),
    })
  );
  toastControls.appendChild(
    createButton({
      label: 'Info Toast',
      variant: 'outline',
      onClick: () => toastHost.showToast({ title: 'Info', message: 'Here is some informative text.' }),
    })
  );

  toastsSection.appendChild(toastControls);

  container.appendChild(buttonsSection);
  container.appendChild(cardsSection);
  container.appendChild(inputsSection);
  container.appendChild(toastsSection);

  root.appendChild(header);
  root.appendChild(nav);
  root.appendChild(container);
}

