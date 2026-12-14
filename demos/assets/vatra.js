'use strict';
const stay = {
  arrival: atDay(today(), 7),
  departure: atDay(today(), 9),
  people: 2,
  photo: 0,
  tub: false,
};
const nightlyRate = 4800,
  tubRate = 900;
const cabinLogo = `<a class="cabin-logo" href="#top" aria-label="Vatra">
<svg viewBox="0 0 60 46" width="54" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="41" cy="10" r="6"/><path d="M2 39 23 6 44 39H2Zm14 0 14-22 14 22H16Zm16-18 5-7 19 25H44M23 6v33"/></svg>Vatra</a>`;
function cabinPage() {
  const cabin = t('Домик', 'Будиночок', 'Cabin');
  const relax = t('Терраса', 'Тераса', 'Terrace');
  const trip = t('Перед поездкой', 'Перед поїздкою', 'Plan your stay');
  const where = t('Яблуница, Украина', 'Яблуниця, Україна', 'Yablunytsia, Ukraine');
  const guests = t('Гости', 'Гості', 'Guests');
  const checkIn = t('Заезд', 'Заїзд', 'Check-in');
  const checkOut = t('Выезд', 'Виїзд', 'Check-out');
  const book = t('Забронировать', 'Забронювати', 'Book your stay');
  const photos = [
    [
      'forest',
      t(
        'Домик на рассвете среди лесистых склонов Карпат',
        'Будиночок на світанку серед лісистих схилів Карпат',
        'Timber cabin in the wooded Carpathian hills at dawn',
      ),
    ],
    [
      'inside',
      t('Спальня с видом на горы', 'Спальня з краєвидом на гори', 'Bedroom overlooking the mountains'),
    ],
    [
      'terrace',
      t(
        'Горячий чан на террасе в сумерках',
        'Гарячий чан на терасі в сутінках',
        'Steaming hot tub on the terrace at dusk',
      ),
    ],
  ];
  const info = [
    [
      t('Как добраться?', 'Як дістатися?', 'How do I get there?'),
      t(
        'От станции Татаров до домика можно доехать на такси. У ворот есть место для одной машины.',
        'Від станції Татарів до будиночка можна доїхати на таксі. Біля воріт є місце для одного авто.',
        'Take a taxi from Tatariv station. There’s space for one car by the gate.',
      ),
      t(
        'Пример маршрута. Здесь укажите свой адрес и ориентиры.',
        'Приклад маршруту. Тут вкажіть свою адресу й орієнтири.',
        'Sample directions. Add your address and local landmarks here.',
      ),
    ],
    [
      t('Во сколько заезд и выезд?', 'О котрій заїзд і виїзд?', 'When can I check in and out?'),
      t(
        'Ключи можно забрать после 15:00. В день отъезда оставьте их в сейфе у двери до 11:00.',
        'Ключі можна забрати після 15:00. У день від’їзду залиште їх у сейфі біля дверей до 11:00.',
        'Pick up the keys after 15:00 and return them to the lockbox by the door before 11:00 on departure day.',
      ),
    ],
    [
      t('Что взять с собой?', 'Що взяти із собою?', 'What should I bring?'),
      t(
        'Захватите продукты для ужина. На кухне есть посуда, масло, соль и кофе. Полотенца и халаты оставим в спальне.',
        'Прихопіть продукти для вечері. На кухні є посуд, олія, сіль і кава. Рушники й халати залишимо в спальні.',
        'Bring groceries for dinner. The kitchen is stocked with cookware, oil, salt and coffee. Towels and robes will be waiting in the bedroom.',
      ),
    ],
  ];
  document.title =
    'Vatra — ' + t('Домик в Карпатах', 'Будиночок у Карпатах', 'A cabin in the Carpathians');
  $('#app').innerHTML = `<main id="top">
  <section class="landscape">
   <div class="views">${photos.map(([pic, alt], i) => `<img class="view ${stay.photo === i ? 'selected' : ''}" alt="${alt}" aria-hidden="${stay.photo !== i}" src="${asset(pic + '.webp')}" fetchpriority="${stay.photo === i ? 'high' : 'low'}">`).join('')}</div>
   <header class="cabin-head">
    ${cabinLogo}
    <nav class="site-links" id="nav-links"><a href="#cabin">${cabin}</a><a href="#terrace">${relax}</a><a href="#trip">${trip}</a></nav>
    <div class="right-head">${languagePicker()}${menuButton()}</div>
   </header>
   <div class="cabin-demo">${demoLink()}</div>
   <div class="cabin-title">
    <div><p>${icon('pin')}${where}</p><h1>${t('Домик<br>в Карпатах', 'Будиночок<br>у Карпатах', 'A cabin in the<br>Carpathians')}</h1></div>
    <div class="slide-controls">
      <span class="photo-index" aria-live="polite"></span>
      <button data-dir="-1" aria-label="${t('Предыдущее фото', 'Попереднє фото', 'Previous photo')}">${icon('left')}</button>
      <button data-dir="1" aria-label="${t('Следующее фото', 'Наступне фото', 'Next photo')}">${icon('right')}</button>
    </div>
   </div>
   <div class="booking-bar">
    ${[
      [checkIn, 'arrival', 'calendar'],
      [checkOut, 'departure', 'calendar'],
      [guests, 'people', 'guests'],
    ]
      .map(
        ([title, key, pic]) =>
          `<button class="bar-field" data-field="${key}">${icon(pic)}<span>${title}<b id="${key}"></b></span>${icon('down')}</button>`,
      )
      .join('')}
    <button class="stay-button book">${book}</button>
   </div>
  </section>
  <section class="cabin-section" id="cabin">
   <img src="${asset('inside.webp')}" alt="${photos[1][1]}" loading="lazy">
   <div>
    <h2>${t('Утро над лесом', 'Ранок над лісом', 'Above the treetops')}</h2>
    <p>${t('Из кровати видно, как из долины поднимается туман. Внизу вас ждут кухня с кофеваркой и гостиная с дровяной печью. Диван раскладывается, если вы приехали вчетвером.', 'З ліжка видно, як із долини піднімається туман. Унизу на вас чекають кухня з кавоваркою та вітальня з дров’яною піччю. Диван розкладається, якщо ви приїхали вчотирьох.', 'Watch mist rise from the valley without leaving your bed. Downstairs there’s a kitchen with a coffee maker and a sitting room with a wood stove. The sofa folds out to sleep two more.')}</p>
    <p class="rate">${price(nightlyRate)} ${t('за ночь', 'за ніч', 'per night')}</p>
    ${sample(t('Пример лендинга отеля. Здесь укажите условия проживания и цену за ночь.', 'Приклад лендингу готелю. Тут вкажіть умови проживання та ціну за ніч.', 'Sample hotel landing page. Add your amenities and nightly rate here.'))}
   </div>
  </section>
  <section class="cabin-section terrace" id="terrace">
   <img src="${asset('terrace.webp')}" alt="${photos[2][1]}" loading="lazy">
   <div>
    <h2>${t('Вечер в чане', 'Вечір у чані', 'A soak at dusk')}</h2>
    <p>${t('К закату растопим чан на террасе. Оставим рядом сухие дрова, чтобы вода оставалась тёплой и после того, как зажгутся звёзды.', 'До заходу сонця розпалимо чан на терасі. Залишимо поряд сухі дрова, щоб вода була теплою й після того, як засвітяться зорі.', 'We’ll heat the wood-fired tub in time for sunset and leave a stack of dry logs nearby to keep the water warm after the stars come out.')}</p>
    <button class="text-link book">${t('Добавить чан к брони', 'Додати чан до бронювання', 'Add the hot tub')} (+${price(tubRate)})</button>
   </div>
  </section>
  <section id="trip" class="cabin-faq">
   <div><h2>${trip}</h2><button class="stay-button book">${book}</button></div>
   <div>${info.map(([q, a, note]) => `<details><summary>${q}${icon('plus')}</summary><p>${a}</p>${note ? sample(note) : ''}</details>`).join('')}</div>
  </section>
  </main>${footer(cabinLogo, t('Демонстрационный отель в Карпатах', 'Демонстраційний готель у Карпатах', 'A fictional retreat in the Carpathians'))}`;
  function update() {
    for (const key of ['arrival', 'departure'])
      $('#' + key).textContent = dateString(stay[key], {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    $('#people').textContent = guestsLabel(stay.people);
    $('.photo-index').innerHTML =
      `0${stay.photo + 1} <i></i> 03<span class="sr-only">${photos[stay.photo][1]}</span>`;
    $$('.view').forEach((el, i) => {
      el.classList.toggle('selected', i === stay.photo);
      el.setAttribute('aria-hidden', i !== stay.photo);
    });
  }
  update();
  function slide(direction) {
    stay.photo = (stay.photo + direction + 3) % 3;
    update();
  }
  $$('[data-dir]').forEach((button) => (button.onclick = () => slide(Number(button.dataset.dir))));
  let touch;
  $('.landscape').addEventListener(
    'touchstart',
    (e) => {
      touch = e.touches[0];
    },
    { passive: true },
  );
  $('.landscape').addEventListener('touchend', (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - touch.clientY) * 2)
      slide(dx < 0 ? 1 : -1);
  });
  function edit(key, back = false) {
    const done = () => {
      update();
      back ? summary() : modal.close();
    };
    if (key === 'people') {
      let chosen = stay.people;
      dialog(
        guests,
        `<div class="summary-line">${t('До четырёх человек', 'До чотирьох осіб', 'Up to four people')}${stepper(chosen, 1, 4, guests)}</div><button class="stay-button full" id="apply">${t('Готово', 'Готово', 'Done')}</button>`,
      );
      watchStepper($('.stepper'), 1, 4, (x) => (chosen = x));
      $('#apply').onclick = () => {
        stay.people = chosen;
        done();
      };
    } else {
      const min = key === 'arrival' ? today() : atDay(stay.arrival, 1);
      calendar(key === 'arrival' ? checkIn : checkOut, min, stay[key], (date) => {
        stay[key] = date;
        if (key === 'arrival') {
          if (stay.departure <= date) stay.departure = atDay(date, 1);
          update();
          edit('departure', back);
        } else done();
      });
    }
  }
  $$('[data-field]').forEach((b) => (b.onclick = () => edit(b.dataset.field)));
  function summary() {
    const nights = Math.round((stay.departure - stay.arrival) / 86400000);
    const nightsText = plural(
      nights,
      t(['ночь', 'ночи', 'ночей'], ['ніч', 'ночі', 'ночей'], ['night', 'nights', 'nights']),
    );
    const total = () => price(nights * nightlyRate + (stay.tub ? tubRate : 0));
    dialog(
      t('Ваша поездка', 'Ваша подорож', 'Your stay'),
      `
      ${[
        [checkIn, 'arrival'],
        [checkOut, 'departure'],
        [guests, 'people'],
      ]
        .map(
          ([name, key]) =>
            `<button class="summary-line edit-field" data-edit="${key}">${name}<strong>${$('#' + key).textContent}</strong></button>`,
        )
        .join('')}
      <label class="summary-line"><span><input type="checkbox" ${stay.tub ? 'checked' : ''}> ${t('Чан на один вечер', 'Чан на один вечір', 'Hot tub for one evening')}</span><strong>+${price(tubRate)}</strong></label>
      <p class="summary-line">${nightsText}<strong id="stay-total" aria-live="polite">${total()}</strong></p>
      ${sample(t('Пример расчёта. Домик не будет забронирован.', 'Приклад розрахунку. Будиночок не буде заброньовано.', 'Sample quote. No reservation will be made.'))}
      <button data-close class="stay-button full">${t('Готово', 'Готово', 'Done')}</button>`,
    );
    $$('[data-edit]').forEach((b) => (b.onclick = () => edit(b.dataset.edit, true)));
    $('input', modal).onchange = (e) => {
      stay.tub = e.target.checked;
      $('#stay-total').textContent = total();
    };
  }
  $$('.book').forEach(
    (button) =>
      (button.onclick = () => {
        if (button.closest('#terrace')) stay.tub = true;
        summary();
      }),
  );
}
mount(cabinPage);
