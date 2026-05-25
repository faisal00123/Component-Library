export function createInput({ id, label, placeholder = '', helperText, type = 'text' } = {}) {
  const wrapper = document.createElement('div');
  wrapper.className = 'field';

  if (!id) id = `input_${Math.random().toString(16).slice(2)}`;

  const lbl = document.createElement('label');
  lbl.className = 'field__label';
  lbl.setAttribute('for', id);
  lbl.textContent = label ?? '';

  const input = document.createElement('input');
  input.className = 'field__input';
  input.id = id;
  input.type = type;
  input.placeholder = placeholder;

  if (helperText) {
    const helper = document.createElement('div');
    helper.className = 'field__helper';
    helper.textContent = helperText;
    wrapper.appendChild(lbl);
    wrapper.appendChild(input);
    wrapper.appendChild(helper);
  } else {
    wrapper.appendChild(lbl);
    wrapper.appendChild(input);
  }

  return wrapper;
}

