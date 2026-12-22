// Chip filter for tile grids (Projects, Blog). Without JS the chips stay hidden and every tile shows.
// Markup: <div data-filter hidden> buttons with data-value ("" = all) </div>, then
// <ul data-filter-list> items with data-kind="a b".
for (const group of document.querySelectorAll<HTMLElement>('[data-filter]')) {
  const list = group.nextElementSibling;
  if (!list?.matches('[data-filter-list]')) continue;
  const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('button[data-value]'));
  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-kind]'));
  const apply = (value: string) => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.value === value));
    for (const it of items) it.hidden = !!value && !it.dataset.kind!.split(' ').includes(value);
  };
  for (const b of buttons) b.addEventListener('click', () => apply(b.dataset.value ?? ''));
  group.hidden = false;
}
