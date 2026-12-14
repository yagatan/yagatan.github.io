'use strict';
const gig = { day: 0, pass: 2, qty: 1 };
const riffLogo = `<a class="riff-logo" href="#top" aria-label="Riff Jazz Fest"><svg viewBox="0 0 92 44" width="92" fill="currentColor" aria-hidden="true">
 <path fill-rule="evenodd" d="M1 3H15Q24 3 24 12V18Q24 24 19 25L26 41H15L10 26V41H1ZM10 11V20H12Q15 20 15 17V14Q15 11 12 11Z"/>
 <path d="M28 3h9v38h-9zM41 3h22v9H51v7h10v8H51v14H41ZM66 3h22v9H76v7h10v8H76v14H66Z"/>
 </svg></a>`;
function riffPage() {
  const lineup = t('Программа', 'Програма', 'Line-up');
  const venue = t('Площадка', 'Локація', 'Venue');
  const passes = t('Билеты', 'Квитки', 'Tickets');
  const tickets = t('Выбрать билет', 'Обрати квиток', 'Get tickets');
  const locationName = t('Киев', 'Київ', 'Kyiv');
  const place = t('Двор «Цех 8», Подол', 'Подвір’я «Цех 8», Поділ', 'Yard 8, Podil');
  const dates = t(
    ['14 августа', '15 августа', '14–15 августа'],
    ['14 серпня', '15 серпня', '14–15 серпня'],
    ['14 August', '15 August', '14–15 August'],
  );
  const days = t(['Суббота', 'Воскресенье'], ['Субота', 'Неділя'], ['Saturday', 'Sunday']);
  const program = [
    [
      [
        '16:30',
        'Lito Trio',
        t(
          'Фортепиано, бас и щётки на малом барабане. Открываем двор тихим сетом под каштанами.',
          'Фортепіано, бас і щітки на малому барабані. Відкриваємо подвір’я тихим сетом під каштанами.',
          'Piano, bass and brushes open the courtyard with a quiet set under the chestnuts.',
        ),
      ],
      [
        '18:00',
        'Zmina Brass',
        t(
          'Шесть духовых и один барабан. Начинают у ворот и идут к сцене через толпу.',
          'Шість духових і один барабан. Починають біля воріт і йдуть до сцени крізь натовп.',
          'Six horns and one drum. They start at the gate and wind through the audience towards the stage.',
        ),
      ],
      [
        '19:30',
        'Marta Kvit Quartet',
        t(
          'Голос и тенор-саксофон ведут диалог на темы старых городских песен.',
          'Голос і тенор-саксофон ведуть діалог на теми старих міських пісень.',
          'Voice and tenor sax trade phrases from old city songs.',
        ),
      ],
      [
        '21:00',
        'Podil After Dark',
        t(
          'Ночной фанк с двумя барабанщиками и тёплым звуком электропиано.',
          'Нічний фанк із двома барабанщиками й теплим звуком електропіано.',
          'Late-night funk with two drummers and warm electric piano.',
        ),
      ],
    ],
    [
      [
        '16:30',
        'Sontse Duo',
        t(
          'Первые полчаса воскресенья отдадим вибрафону и контрабасу.',
          'Перші пів години неділі віддамо вібрафону й контрабасу.',
          'Vibraphone and upright bass share the stage for the first half hour of Sunday’s programme.',
        ),
      ],
      [
        '18:00',
        'Ostap Runa Five',
        t(
          'Квинтет впервые сыграет сюиту, написанную в ночных поездах.',
          'Квінтет уперше зіграє сюїту, написану в нічних потягах.',
          'A quintet premieres a suite written on overnight trains.',
        ),
      ],
      [
        '19:30',
        'Viter Ensemble',
        t(
          'Три саксофона, ритм-секция и петли из записей летней грозы.',
          'Три саксофони, ритм-секція й петлі із записів літньої грози.',
          'Three saxophones, a rhythm section and field recordings of a summer storm.',
        ),
      ],
      [
        '21:00',
        'Riff All Stars',
        t(
          'Музыканты обоих дней соберутся на сцене для финального джема.',
          'Музиканти обох днів зберуться на сцені для фінального джему.',
          'Players from both nights meet on stage for a closing jam.',
        ),
      ],
    ],
  ];
  const prices = [850, 850, 1450];
  const more = t('О выступлении', 'Про виступ', 'About the set');
  const title = t('Джазовый фестиваль в Киеве', 'Джазовий фестиваль у Києві', 'Jazz festival in Kyiv');
  const spines = Array.from({ length: 36 }, (_, i) =>
    [
      50 + Math.cos((i * Math.PI) / 18) * (i % 2 ? 44 : 50),
      50 + Math.sin((i * Math.PI) / 18) * (i % 2 ? 44 : 50),
    ]
      .map((x) => x + '%')
      .join(' '),
  ).join(',');
  document.title = 'Riff Jazz Fest — ' + title;
  $('#app').innerHTML = `
 <main id="top">
  <div class="poster">
    <header class="gig-head">
      <div>${riffLogo}${demoLink()}</div>
      <nav class="site-links" id="nav-links"><a href="#program">${lineup}</a><a href="#venue">${venue}</a><a href="#tickets">${passes}</a></nav>
      <div>${languagePicker()}${menuButton()}</div>
    </header>
    <section class="poster-art">
      <div class="poster-type">
        ${demoLink()}
        <h1 aria-label="Riff Jazz Fest"><span>RIFF</span><span>JAZZ FEST</span></h1>
        <svg class="accents" viewBox="0 0 130 119" fill="currentColor" aria-hidden="true"><path d="m6 83 9-81 22 5-23 78zM32 95 87 8l18 14-66 79zM47 108l73-38 6 22-76 25z"/></svg>
      </div>
      <div class="poster-actions"><button class="ticket-button get-pass">${icon('ticket')}${tickets}</button><a href="#program">${lineup}${icon('down')}</a></div>
      <img class="player" fetchpriority="high" src="${asset('sax.webp')}" alt="${t('Саксофонист в тёмных очках', 'Саксофоніст у темних окулярах', 'Saxophonist in sunglasses')}">
      <div class="star" style="clip-path:polygon(${spines})"><strong>14–15</strong><span>${t('августа', 'серпня', 'August')} 2027</span><b>${locationName}</b></div>
    </section>
  </div>
  <section id="program" class="lineup">
    <div class="dates">
      <h2>${lineup}</h2>
      <div class="days" role="group" aria-label="${lineup}">${days.map((d, i) => `<button data-day-n="${i}" aria-pressed="${i === gig.day}"><span>${d}</span> ${dates[i]}</button>`).join('')}</div>
      ${sample(t('Пример программы. Замените имена музыкантов и время выступлений.', 'Приклад програми. Замініть імена музикантів та час виступів.', 'Sample line-up. Replace the artists and set times with your own.'))}
    </div>
    <div id="sets" aria-live="polite"></div>
  </section>
  <section id="venue" class="venue">
    <img src="${asset('venue.webp')}" alt="${t('Зрители у сцены в кирпичном дворе', 'Глядачі біля сцени в цегляному дворі', 'The crowd in front of the courtyard stage')}" loading="lazy">
    <div><h2>${place}</h2>
      <p>${t('Два вечера на открытом воздухе в старом фабричном дворе. Ворота открываются в 16:00. Вход со стороны набережной, под жёлтой аркой.', 'Два вечори просто неба на старому фабричному подвір’ї. Брама відчиняється о 16:00. Вхід з боку набережної, під жовтою аркою.', 'Two open-air evenings in an old factory courtyard. Gates open at 16:00. Come through the yellow arch on the riverfront.')}</p>
      ${sample(t('Это вымышленная площадка. Здесь будут адрес и схема прохода.', 'Це вигадана локація. Тут будуть адреса та схема проходу.', 'This venue is fictional. Add the address and directions here.'))}
    </div>
  </section>
  <section id="tickets" class="tickets">
   <div><h2>${passes}</h2>${sample(t('Пример лендинга фестиваля. Даты и стоимость билетов условные.', 'Приклад лендингу фестивалю. Дати й ціни квитків умовні.', 'Sample festival landing page. Dates and prices are illustrative.'))}</div>
   <div class="pass-types">${dates.map((day, i) => `<button data-pass="${i}" class="pass-strip"><span>${icon('ticket')}${day}</span><strong>${price(prices[i])}</strong>${icon('diagonal')}</button>`).join('')}</div>
  </section>
 </main>
 ${footer(riffLogo, 'Riff Jazz Fest 2027, ' + locationName)}`;
  function showDay() {
    $$('[data-day-n]').forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.dayN) === gig.day));
    $('#sets').innerHTML = program[gig.day]
      .map(
        ([hour, artist, bio]) =>
          `<details><summary><time>${hour}</time><span>${artist}</span>${icon('plus')}<span class="sr-only">${more}</span></summary><p>${bio}</p></details>`,
      )
      .join('');
  }
  showDay();
  $$('[data-day-n]').forEach(
    (b) =>
      (b.onclick = () => {
        gig.day = Number(b.dataset.dayN);
        showDay();
      }),
  );
  const qty = t('Количество', 'Кількість', 'Quantity');
  const sum = () => price(prices[gig.pass] * gig.qty);
  function getPass() {
    dialog(
      tickets,
      `
     <div class="pass-picker" role="group" aria-label="${passes}">
     ${dates.map((d, i) => `<button data-type="${i}" aria-pressed="${gig.pass === i}">${d}<strong>${price(prices[i])}</strong></button>`).join('')}
     </div>
     <div class="summary-line">${qty}${stepper(gig.qty, 1, 8, qty)}</div>
     <p class="summary-line">${t('Итого', 'Разом', 'Total')}<strong id="ticket-total" aria-live="polite">${sum()}</strong></p>
     ${sample(t('Здесь можно посмотреть образец билета. Деньги не спишутся.', 'Тут можна переглянути зразок квитка. Гроші не спишуться.', 'Preview a sample ticket here. You won’t be charged.'))}
     <button class="ticket-button full" id="stub">${t('Показать билет', 'Показати квиток', 'Preview ticket')}</button>`,
    );
    $$('[data-type]').forEach(
      (b) =>
        (b.onclick = () => {
          gig.pass = Number(b.dataset.type);
          $$('[data-type]').forEach((btn) => btn.setAttribute('aria-pressed', btn === b));
          $('#ticket-total').textContent = sum();
        }),
    );
    watchStepper($('.stepper'), 1, 8, (n) => {
      gig.qty = n;
      $('#ticket-total').textContent = sum();
    });
    $('#stub').onclick = () => {
      dialog(
        t('Образец билета', 'Зразок квитка', 'Sample ticket'),
        `
       <div class="stub">
         <b>RIFF JAZZ FEST</b>
         <p>${locationName}, ${place}</p>
         <strong>${dates[gig.pass]} 2027</strong>
         <div>${qty} × ${gig.qty}<span>${sum()}</span></div>
         <em>${t('Образец. Для входа недействителен.', 'Зразок. Для входу недійсний.', 'Sample only. Not valid for entry.')}</em>
       </div>
       <button class="ticket-button full" id="change-pass">${t('Изменить выбор', 'Змінити вибір', 'Edit selection')}</button>`,
        'pass-preview',
      );
      $('#change-pass').onclick = getPass;
    };
  }
  $('.get-pass').onclick = getPass;
  $$('[data-pass]').forEach(
    (b) =>
      (b.onclick = () => {
        gig.pass = Number(b.dataset.pass);
        getPass();
      }),
  );
}
mount(riffPage);
