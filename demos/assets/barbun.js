'use strict';
const table = { date: atDay(today(), 1), people: 2, time: '19:00', zone: 0 };
let dishCategory = 0;
const bistroLogo = '<a href="#top" class="bistro-logo">Barbun</a>';
function bistroPage() {
  const menu = t('Меню', 'Меню', 'Menu');
  const address = t('Как нас найти', 'Як нас знайти', 'Find us');
  const reserve = t('Занять столик', 'Обрати столик', 'Book a table');
  const hours = t(
    'Ежедневно с 12:00 до 23:00',
    'Щодня з 12:00 до 23:00',
    'Every day from 12:00 to 23:00',
  );
  const place = t('Одесса, Рыбный спуск, 7', 'Одеса, Рибний узвіз, 7', '7 Rybnyi Descent, Odesa');
  const groups = t(
    ['Из моря', 'К столу', 'Напитки'],
    ['З моря', 'До столу', 'Напої'],
    ['Seafood', 'Sides', 'Drinks'],
  );
  const dishes = [
    [
      [
        t('Сардины на гриле', 'Сардини на грилі', 'Grilled sardines'),
        t(
          'Петрушка, чеснок и печёный лимон',
          'Петрушка, часник і печений лимон',
          'Parsley, garlic and charred lemon',
        ),
        320,
      ],
      [
        t('Барабулька', 'Барабулька', 'Red mullet'),
        t(
          'Хрустящая корочка и соус айоли',
          'Хрустка скоринка й соус айолі',
          'Fried until crisp, served with aioli',
        ),
        360,
      ],
      [
        t('Мидии в белом вине', 'Мідії в білому вині', 'Mussels in white wine'),
        t(
          'Сливки, лук-шалот и хлеб для соуса',
          'Вершки, цибуля-шалот і хліб до соусу',
          'Cream, shallots and bread for dipping',
        ),
        390,
      ],
      [
        t('Креветки со сковороды', 'Креветки з пательні', 'Pan-fried prawns'),
        t(
          'Сливочное масло, чили и цедра',
          'Вершкове масло, чилі й цедра',
          'Butter, chilli and lemon zest',
        ),
        420,
      ],
    ],
    [
      [
        t('Салат из томатов', 'Салат із томатів', 'Tomato salad'),
        t(
          'Красный лук, брынза и базилик',
          'Червона цибуля, бринза й базилік',
          'Red onion, brined cheese and basil',
        ),
        190,
      ],
      [
        t('Печёный картофель', 'Печена картопля', 'Roast potatoes'),
        t(
          'Розмарин, морская соль и айоли',
          'Розмарин, морська сіль та айолі',
          'Rosemary, sea salt and aioli',
        ),
        140,
      ],
      [
        t('Тёплые оливки', 'Теплі оливки', 'Warm olives'),
        t('Тимьян и апельсиновая корка', 'Чебрець і апельсинова шкірка', 'Thyme and orange peel'),
        125,
      ],
      [
        t('Домашняя фокачча', 'Домашня фокача', 'House focaccia'),
        t('Подаём с оливковым маслом', 'Подаємо з оливковою олією', 'Served with olive oil'),
        90,
      ],
    ],
    [
      [
        t('Лимонад с мятой', 'Лимонад із м’ятою', 'Mint lemonade'),
        t(
          'Сок двух лимонов, мята и лёд',
          'Сік двох лимонів, м’ята й лід',
          'Two lemons, fresh mint and ice',
        ),
        110,
      ],
      [
        t('Домашнее белое', 'Домашнє біле', 'House white'),
        t('Сухое вино, 150 мл', 'Сухе вино, 150 мл', 'Dry white wine, 150 ml'),
        160,
      ],
      [
        t('Розовое игристое', 'Рожеве ігристе', 'Sparkling rosé'),
        t('Брют, 150 мл', 'Брют, 150 мл', 'Brut, 150 ml'),
        185,
      ],
      [
        t('Холодный чай', 'Холодний чай', 'Iced tea'),
        t('Чёрный чай, персик и чабрец', 'Чорний чай, персик і чебрець', 'Black tea, peach and thyme'),
        100,
      ],
    ],
  ];
  document.title = 'Barbun — ' + t('Рыбное бистро', 'Рибне бістро', 'Seaside bistro');
  $('#app').innerHTML = `<main id="top">
    <div class="awning"></div>
    <header class="bistro-nav">
      <nav class="site-links" id="nav-links"><a href="#menu">${menu}</a><a href="#visit">${address}</a></nav>
      ${bistroLogo}
      <div class="nav-tools">${languagePicker()}<button class="table-button outline">${reserve}</button>${menuButton()}</div>
    </header>
    <section class="welcome">
      <div class="welcome-text">
        ${demoLink()}
        <h1>${t('Рыба, вино<br>и лимоны', 'Риба, вино<br>й лимони', 'Fish, wine<br>& lemons')}</h1>
        <p>${t('Рыбное бистро у Одесского порта. Жарим барабульку и разливаем вино по бокалам.', 'Рибне бістро біля Одеського порту. Смажимо барабульку й розливаємо вино по келихах.', 'A little seafood bistro by the port of Odesa. Crispy red mullet and wine by the glass.')}</p>
        <div class="bistro-actions"><a class="menu-button-red" href="#menu">${t('Смотреть меню', 'Дивитися меню', 'See the menu')}${icon('down')}</a><button class="mobile-book table-button">${reserve}</button></div>
      </div>
      <img class="mascot" fetchpriority="high" src="${asset('prawn.webp')}" alt="${t('Креветка в тельняшке и тёмных очках поднимает бокал', 'Креветка в тільнику й темних окулярах піднімає келих', 'A prawn in a sailor shirt and sunglasses raises a glass')}">
    </section>
    <section id="menu" class="dinner">
     <figure><img loading="lazy" src="${asset('catch.webp')}" alt="${t('Сардины с поджаренным лимоном на полосатом блюде', 'Сардини з підпеченим лимоном на смугастій тарелі', 'Grilled sardines and lemon on a striped platter')}"></figure>
     <div class="menu-paper">
       <h2>${t('На обед и ужин', 'На обід і вечерю', 'Lunch & dinner')}</h2>
       <div class="category-list" role="group" aria-label="${menu}">${groups.map((g, i) => `<button data-group="${i}" aria-pressed="${i === dishCategory}">${g}</button>`).join('')}</div>
       <dl id="dishes" aria-live="polite"></dl>
       ${sample(t('Пример меню. Здесь укажите свои блюда, состав и цены.', 'Приклад меню. Тут вкажіть свої страви, склад і ціни.', 'Sample menu. Add your dishes, ingredients and prices here.'))}
     </div>
    </section>
    <section id="visit" class="visit">
      <img loading="lazy" src="${asset('shell.webp')}" alt="">
      <h2>${t('К морю на ужин', 'До моря на вечерю', 'Dinner by the sea')}</h2>
      <p>${place}<br>${hours}</p>
      <button class="menu-button-red table-button">${reserve}</button>
      ${sample(t('Пример лендинга бистро. Адрес и часы работы вымышлены.', 'Приклад лендингу бістро. Адреса й години роботи вигадані.', 'Sample bistro landing page. The address and hours are fictional.'))}
    </section>
   </main>
   ${footer(bistroLogo, t('Рыбное бистро в Одессе', 'Рибне бістро в Одесі', 'Seafood bistro in Odesa'))}
   <div class="awning"></div>`;
  function renderMenu() {
    $$('[data-group]').forEach((b) =>
      b.setAttribute('aria-pressed', Number(b.dataset.group) === dishCategory),
    );
    $('#dishes').innerHTML = dishes[dishCategory]
      .map(
        ([dish, description, cost]) =>
          `<div><dt>${dish}</dt><dd class="cost">${price(cost)}</dd><dd>${description}</dd></div>`,
      )
      .join('');
  }
  $$('[data-group]').forEach(
    (b) =>
      (b.onclick = () => {
        dishCategory = Number(b.dataset.group);
        renderMenu();
      }),
  );
  renderMenu();

  const zones = t(['В зале', 'На террасе'], ['У залі', 'На терасі'], ['Indoors', 'On the terrace']);
  const count = t('Гости', 'Гості', 'Guests');
  const date = t('Дата', 'Дата', 'Date');
  const time = t('Время', 'Час', 'Time');
  const zoneName = t('Где сядем?', 'Де сядемо?', 'Where would you like to sit?');
  const dayText = () => dateString(table.date, { day: 'numeric', month: 'long', year: 'numeric' });
  const disclaimer = t(
    'Пример бронирования. Заявка останется на этом устройстве.',
    'Приклад бронювання. Заявка залишиться на цьому пристрої.',
    'Sample booking. Your selection stays on this device.',
  );
  function showTable() {
    dialog(
      reserve,
      `
      <button class="summary-line table-date">${date}<strong>${dayText()}${icon('calendar')}</strong></button>
      <label class="summary-line">${time}<select id="clock">${Array.from({ length: 21 }, (_, i) => {
        const v = 12 + Math.floor(i / 2) + ':' + (i % 2 ? '30' : '00');
        return `<option ${table.time === v ? 'selected' : ''}>${v}</option>`;
      }).join('')}</select></label>
      <div class="summary-line">${count}${stepper(table.people, 1, 6, count)}</div>
      <div class="seat-pick"><p>${zoneName}</p>${zones.map((zone, i) => `<button data-zone="${i}" aria-pressed="${i === table.zone}">${zone}</button>`).join('')}</div>
      ${sample(disclaimer)}
      <button class="menu-button-red full" id="review-table">${t('Посмотреть бронь', 'Переглянути бронювання', 'Review booking')}</button>`,
    );
    $('.table-date').onclick = () =>
      calendar(date, atDay(today(), 1), table.date, (d) => {
        table.date = d;
        showTable();
      });
    $('#clock').onchange = (e) => (table.time = e.target.value);
    watchStepper($('.stepper'), 1, 6, (n) => (table.people = n));
    $$('[data-zone]').forEach(
      (b) =>
        (b.onclick = () => {
          table.zone = Number(b.dataset.zone);
          $$('[data-zone]').forEach((el) => el.setAttribute('aria-pressed', el === b));
        }),
    );
    $('#review-table').onclick = () => {
      dialog(
        t('Пример брони', 'Приклад бронювання', 'Sample booking'),
        `<div class="reservation">
        <img src="${asset('shell.webp')}" alt="">
        <p>${dayText()}, ${table.time}</p>
        <strong>${guestsLabel(table.people)}</strong>
        <p>${zones[table.zone]}</p></div>
        ${sample(t('Столик не забронирован. Здесь гость увидит подтверждение от бистро.', 'Столик не заброньовано. Тут гість побачить підтвердження від бістро.', 'No table has been reserved. Your bistro’s confirmation would appear here.'))}
        <button class="menu-button-red full" id="redo">${t('Изменить выбор', 'Змінити вибір', 'Edit selection')}</button>`,
      );
      $('#redo').onclick = showTable;
    };
  }
  $$('.table-button').forEach((b) => (b.onclick = showTable));
}
mount(bistroPage);
