'use strict';
// Общие функции. Во всех текстах порядок языков одинаковый — русский, украинский, английский.
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const languages = ['ru', 'uk', 'en'];
const langName = ['Русский', 'Українська', 'English'];
const storageKey = 'landing-examples-language';
const params = new URLSearchParams(location.search);
let requested = params.get('lang');
if (requested === 'ua') requested = 'uk';
if (!languages.includes(requested)) {
  try {
    requested = localStorage.getItem(storageKey);
  } catch {}
}
let lang = languages.includes(requested) ? requested : 'uk';
const t = (...texts) => texts[languages.indexOf(lang)];
const locale = () => t('ru-RU', 'uk-UA', 'en-GB');
const pageLink = (page) => page + '.html?lang=' + lang;
const asset = (file) => 'assets/' + file;
const price = (n) => n.toLocaleString('uk-UA', { useGrouping: 'always' }) + ' ₴';
const plural = (n, words) => {
  const index = { one: 0, few: 1, many: 2, other: 2 }[new Intl.PluralRules(locale()).select(n)];
  return n + ' ' + words[index];
};
const guestsLabel = (n) =>
  plural(n, t(['гость', 'гостя', 'гостей'], ['гість', 'гості', 'гостей'], ['guest', 'guests', 'guests']));
const dateString = (d, options = { day: 'numeric', month: 'short' }) =>
  d.toLocaleDateString(locale(), options);
const atDay = (date, n = 0) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n, 12);
const today = () => atDay(new Date());
const pictograms = {
  grid: '<rect x="3" y="3" width="7" height="7" rx=".7"/><rect x="14" y="3" width="7" height="7" rx=".7"/><rect x="3" y="14" width="7" height="7" rx=".7"/><rect x="14" y="14" width="7" height="7" rx=".7"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1"/>',
  guests:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 6 0 0 1 14 0m-1-15.5a3.5 3.5 0 0 1 0 7M17 14a6 6 0 0 1 5 6"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  left: '<path d="M21 12H3m8-8-8 8 8 8"/>',
  right: '<path d="M3 12h18m-8-8 8 8-8 8"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  up: '<path d="M12 21V3m-8 8 8-8 8 8"/>',
  diagonal: '<path d="M5 19 19 5M6 5h13v13"/>',
  menu: '<path d="M2 8h20M2 16h20"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  bag: '<path d="M4 7h16l1 14H3L4 7Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  minus: '<path d="M4 12h16"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 16v-5m0-3h.01"/>',
  check: '<path d="m4 13 5 5L20 6"/>',
  zoom: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
  ticket: '<path d="M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6V5ZM15 5v2m0 4v2m0 4v2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};
function icon(name) {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round">${pictograms[name]}</svg>`;
}
function languagePicker() {
  return `<div class="languages" role="group" aria-label="${t('Язык', 'Мова', 'Language')}">${languages
    .map(
      (l, i) =>
        `<button data-lang="${l}" lang="${l}" aria-pressed="${l === lang}" aria-label="${['RU', 'UA', 'EN'][i]} — ${langName[i]}" title="${langName[i]}">${['RU', 'UA', 'EN'][i]}</button>`,
    )
    .join('')}</div>`;
}
const allExamples = () => t('Все примеры', 'Усі приклади', 'All examples');
const example = () => t('Пример лендинга', 'Приклад лендингу', 'Sample landing page');
const demoLink = (text = example()) =>
  `<a class="demo-link" href="${pageLink('index')}" title="${allExamples()}">${icon('grid')}<span>${text}</span></a>`;
const sample = (text) => `<p class="sample">${icon('info')}<span>${text}</span></p>`;
const menuButton = () =>
  `<button class="menu-button" aria-label="${t('Открыть меню', 'Відкрити меню', 'Open menu')}" aria-expanded="false" aria-controls="nav-links">${icon('menu')}</button>`;
const footer = (logo, caption) =>
  `<footer class="base-footer"><div class="footer-text">${logo}<span>${caption}</span></div><div>${demoLink(allExamples())}<a class="back-top" href="#top" aria-label="${t('Наверх', 'Вгору', 'Back to top')}">${icon('up')}</a></div></footer>`;
const closeText = () => t('Закрыть', 'Закрити', 'Close');
const modal = $('#modal');
function dialog(title, content, style = '') {
  modal.className = style;
  modal.innerHTML = `<header class="dialog-head"><h2 id="modal-title">${title}</h2><button class="dialog-close" data-close aria-label="${closeText()}">${icon('close')}</button></header>${content}`;
  if (!modal.open) modal.showModal();
  else $('.dialog-close', modal).focus({ preventScroll: true });
  modal.scrollTop = 0;
}
modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) modal.close();
  if (e.target !== modal) return;
  const b = modal.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    modal.close();
});
const stepper = (value, min, max, text, key = 'count') => `
 <div class="stepper" data-stepper="${key}">
   <button type="button" data-change="-1" aria-label="${t('Уменьшить', 'Зменшити', 'Decrease')} · ${text}" ${value <= min ? 'disabled' : ''}>${icon('minus')}</button>
   <output aria-live="polite">${value}</output>
   <button type="button" data-change="1" aria-label="${t('Увеличить', 'Збільшити', 'Increase')} · ${text}" ${value >= max ? 'disabled' : ''}>${icon('plus')}</button>
 </div>`;
function watchStepper(node, min, max, onChange) {
  node.addEventListener('click', (e) => {
    const action = e.target.closest('[data-change]');
    if (!action) return;
    const output = $('output', node);
    const next = Math.min(max, Math.max(min, Number(output.value) + Number(action.dataset.change)));
    output.value = next;
    const [minus, plus] = $$('button', node);
    minus.disabled = next <= min;
    plus.disabled = next >= max;
    if (action.disabled) (action === minus ? plus : minus).focus({ preventScroll: true });
    onChange(next);
  });
}
function mount(draw) {
  function refresh() {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(storageKey, lang);
    } catch {}
    draw();
    const nav = $('#nav-links'),
      toggle = $('.menu-button');
    if (toggle) {
      const setOpen = (open) => {
        nav.classList.toggle('visible', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute(
          'aria-label',
          open ? closeText() : t('Открыть меню', 'Відкрити меню', 'Open menu'),
        );
        toggle.innerHTML = icon(open ? 'close' : 'menu');
      };
      toggle.onclick = () => {
        const open = !nav.classList.contains('visible');
        setOpen(open);
        if (open) $('a', nav).focus({ preventScroll: true });
      };
      document.onfocusin = (e) => {
        if (nav.classList.contains('visible') && !nav.contains(e.target) && e.target !== toggle)
          setOpen(false);
      };
      document.onkeydown = (e) => {
        if (e.key === 'Escape' && nav.classList.contains('visible')) {
          setOpen(false);
          toggle.focus();
        }
      };
      document.onclick = (e) => {
        if (!toggle.contains(e.target) && nav.classList.contains('visible')) setOpen(false);
      };
    }
    $$('[data-lang]').forEach(
      (el) =>
        (el.onclick = () => {
          if (el.dataset.lang === lang) return;
          lang = el.dataset.lang;
          try {
            const u = new URL(location.href);
            u.searchParams.set('lang', lang);
            history.replaceState({}, '', u);
          } catch {}
          refresh();
          $('[data-lang="' + lang + '"]').focus({ preventScroll: true });
        }),
    );
  }
  refresh();
  if (location.hash)
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}

// Календарь с понедельника. Храним календарные даты на полдень по местному времени.
function calendar(title, min, current, pick) {
  let month = new Date(current.getFullYear(), current.getMonth(), 1, 12);
  dialog(title, '<div class="calendar"></div>');
  const cal = $('.calendar');
  function renderMonth() {
    const pre = (month.getDay() + 6) % 7;
    const numDays = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const weekdays = t(
      ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
      ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
    );
    const previousDisabled = atDay(month, -1) < min;
    cal.innerHTML = `<div class="month-controls">
      <button data-month="-1" aria-label="${t('Предыдущий месяц', 'Попередній місяць', 'Previous month')}" ${previousDisabled ? 'disabled' : ''}>${icon('left')}</button>
      <strong aria-live="polite">${dateString(month, { month: 'long', year: 'numeric' })}</strong>
      <button data-month="1" aria-label="${t('Следующий месяц', 'Наступний місяць', 'Next month')}">${icon('right')}</button>
      </div>
      <div class="month-days">
      ${weekdays.map((w) => '<span>' + w + '</span>').join('')}${'<i></i>'.repeat(pre)}
      ${Array.from({ length: numDays }, (_, i) => {
        const d = atDay(month, i);
        return `<button data-day="${i}" aria-label="${dateString(d, { dateStyle: 'full' })}" aria-pressed="${+d === +current}" ${d < min ? 'disabled' : ''}>${i + 1}</button>`;
      }).join('')}</div>`;
    $$('[data-month]', cal).forEach(
      (b) =>
        (b.onclick = () => {
          const diff = Number(b.dataset.month);
          month.setMonth(month.getMonth() + diff);
          renderMonth();
          const newButton = $('[data-month="' + diff + '"]', cal);
          (newButton.disabled ? $('[data-month="1"]', cal) : newButton).focus({ preventScroll: true });
        }),
    );
    $$('[data-day]', cal).forEach((b) => (b.onclick = () => pick(atDay(month, Number(b.dataset.day)))));
  }
  renderMonth();
}
