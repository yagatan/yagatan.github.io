'use strict';
let compact = false;
const deviceSvg = [
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13.5" rx="1.7"/><path d="M9 21h6m-3-3v3"/></svg>',
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.4"/><path d="M11 19h2"/></svg>',
];
const galleryMark = `<svg class="gallery-mark" viewBox="0 0 36 36" aria-hidden="true">
  <path fill="#364b3b" d="M1 1h15v15H1z"/>
  <path fill="#d83822" d="M20 1h7.5A7.5 7.5 0 0 1 35 8.5V16H20Z"/>
  <circle fill="#f5640f" cx="8.5" cy="27.5" r="7.5"/>
  <path fill="#1b1a18" d="M20 35V20h15z"/>
</svg>`;
function gallery() {
  const heading = t('Примеры лендингов', 'Приклади лендингів', 'Landing page examples');
  const preview = t(
    ['Версия для компьютера', 'Версия для телефона'],
    ['Версія для комп’ютера', 'Версія для телефона'],
    ['Desktop previews', 'Mobile previews'],
  );
  const works = [
    ['vatra', 'Vatra', t('Горный отель', 'Гірський готель', 'Mountain retreat')],
    ['barbun', 'Barbun', t('Рыбное бистро', 'Рибне бістро', 'Seafood bistro')],
    ['form', 'Form', t('Портативная колонка', 'Портативна колонка', 'Portable speaker')],
    ['riff', 'Riff Jazz Fest', t('Джазовый фестиваль', 'Джазовий фестиваль', 'Jazz festival')],
  ];
  document.title = heading;
  $('#app').innerHTML = `<main class="gallery">
    <header class="directory">
      <h1>${galleryMark}${heading}</h1>
      <div class="tools">
        <div class="formats" role="group" aria-label="${t('Предпросмотр', 'Передперегляд', 'Preview')}">
        ${deviceSvg.map((drawing, i) => `<button data-screen="${i}" title="${preview[i]}" aria-label="${preview[i]}" aria-pressed="${i === Number(compact)}">${drawing}</button>`).join('')}
        </div>
        ${languagePicker()}
      </div>
    </header>
    <div id="examples"></div>
    <p class="fineprint">${t('Это интерактивные примеры. Бренды, цены и события вымышлены.', 'Це інтерактивні приклади. Бренди, ціни та події вигадані.', 'These are interactive examples. Brands, prices and events are fictional.')}</p>
  </main>`;
  function paint() {
    $('#examples').className = compact ? 'phones' : 'desktops';
    $('#examples').innerHTML = works
      .map(
        ([page, name, type]) => `
    <a class="preview" href="${pageLink(page)}">
      <div class="snapshot"><img alt="" src="${asset('previews/' + page + '-' + lang + (compact ? '-phone' : '') + '.webp')}"></div>
      <div class="legend"><strong>${name}</strong><span>${type}</span>${icon('diagonal')}</div>
    </a>`,
      )
      .join('');
  }
  $$('[data-screen]').forEach(
    (b) =>
      (b.onclick = () => {
        compact = b.dataset.screen === '1';
        $$('[data-screen]').forEach((el) => el.setAttribute('aria-pressed', el === b));
        paint();
      }),
  );
  paint();
}
mount(gallery);
