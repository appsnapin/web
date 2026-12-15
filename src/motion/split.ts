export function splitWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone === '1') {
    return Array.from(el.querySelectorAll<HTMLElement>('[data-split-word]'));
  }
  const original = el.textContent?.trim() ?? '';
  el.setAttribute('aria-label', original);
  el.dataset.splitDone = '1';

  const words = original.split(/\s+/);
  el.textContent = '';
  const spans: HTMLElement[] = [];

  words.forEach((word, idx) => {
    const mask = document.createElement('span');
    mask.className = 'word-mask';
    mask.setAttribute('aria-hidden', 'true');

    const inner = document.createElement('span');
    inner.className = 'inline-block';
    inner.dataset.splitWord = '1';
    inner.textContent = word;

    mask.appendChild(inner);
    el.appendChild(mask);
    spans.push(inner);

    if (idx < words.length - 1) {
      el.appendChild(document.createTextNode(' '));
    }
  });

  return spans;
}
