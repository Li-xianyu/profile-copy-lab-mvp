export function syncInputValue(element, value) {
  if (!element) return;
  const nextValue = value == null ? '' : String(value);
  if (element.value !== nextValue) {
    element.value = nextValue;
  }
}

export function setButtonState(button, options) {
  if (!button) return;
  button.disabled = !!options.disabled;
  button.dataset.loading = options.loading ? 'true' : 'false';
  button.setAttribute('aria-busy', options.loading ? 'true' : 'false');
}

export function profileCategoryToCN(category) {
  const map = {
    personality: '性格',
    habits: '习惯',
    hobbies: '爱好',
    interaction_style: '互动方式',
    state: '状态'
  };
  return map[category] || category;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
