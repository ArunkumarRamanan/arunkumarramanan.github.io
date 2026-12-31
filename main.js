(() => {
  const root = document.querySelector('.path');
  if (!root) return;
  const portrait = root.querySelector('.photo img');
  portrait.onerror = () => portrait.hidden = true;
  if (portrait.complete && !portrait.naturalWidth) portrait.hidden = true;
  const walk = root.querySelector('.walk');
  const items = [...walk.querySelectorAll('li')];
  const next = walk.querySelector('#next');
  const output = walk.querySelector('.output');
  const label = i => items[i].querySelector('a').textContent;
  const buttons = items.map(({id}, i) => {
    const button = document.createElement('button');
    button.textContent = `${i+1} ${label(i)}`;
    button.onclick = () => select(id);
    walk.querySelector('.steps').append(button);
    return button;
  });
  function select(id, update = true) {
    const i = items.findIndex(item => item.id === id);
    if (i < 0) return;
    buttons.forEach((b,j) => b.setAttribute('aria-pressed', i === j));
    walk.querySelectorAll('[data-stage]').forEach(g => g.toggleAttribute('data-active',g.dataset.stage === id));
    output.replaceChildren(...Array.from(items[i].querySelectorAll('h3,p'), el => el.cloneNode(true)));
    const j = (i+1)%items.length;
    next.textContent = j ? `Next: ${label(j)} →` : 'Back to query ↺';
    next.onclick = () => select(items[j].id);
    if (update && location.hash !== '#' + id) history.replaceState(null,'','#'+id);
  }
  const initial = location.hash.slice(1);
  const direct = items.some(item => item.id === initial);
  select(direct ? initial : items[0].id, false);
  walk.querySelector('ol').hidden = true;
  next.hidden = false;
  if (direct) walk.scrollIntoView();
})();