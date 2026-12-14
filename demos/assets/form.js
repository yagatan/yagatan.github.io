'use strict';
const variants = ['orange', 'stone', 'blue'];
const unitPrice = 3490;
const product = { color: 0, cart: [0, 0, 0] };
const formLogo = `<a class="form-logo" href="#top" aria-label="Form"><svg width="40" height="36" viewBox="0 0 40 36" fill="currentColor" aria-hidden="true">
  <path d="M1 13C1 5.82 6.82 0 14 0h25v8H14a5 5 0 0 0-5 5v23H1Z"/><path d="M12 15a4 4 0 0 1 4-4h17v8H20v17h-8Z"/><path d="M23 22h8v14h-8z"/>
</svg>form</a>`;
function formPage() {
  const colors = t(
    ['Мандарин', 'Известняк', 'Атлантика'],
    ['Мандарин', 'Вапняк', 'Атлантика'],
    ['Tangerine', 'Limestone', 'Atlantic'],
  );
  const feature = t('Обзор', 'Огляд', 'Overview');
  const specs = t('Характеристики', 'Характеристики', 'Tech specs');
  const box = t('Комплектация', 'Комплектація', 'In the box');
  const bag = t('Корзина', 'Кошик', 'Bag');
  const speaker = t('Портативная колонка', 'Портативна колонка', 'Portable speaker');
  const add = t('В корзину', 'До кошика', 'Add to bag');
  const choose = t('Цвет', 'Колір', 'Colour');
  const alt = (i) => speaker + ' Mono S1, ' + colors[i];
  const amountInBag = () => product.cart.reduce((a, b) => a + b, 0);
  const contents = t(
    'Колонка Mono S1 со съёмной петлёй, карабин и кабель USB-C длиной 80 см. Сетевой адаптер приобретается отдельно.',
    'Колонка Mono S1 зі знімною петлею, карабін і кабель USB-C завдовжки 80 см. Мережевий адаптер можна придбати окремо.',
    'Mono S1 with a detachable loop, a carabiner and an 80 cm USB-C cable. A wall adapter is available separately.',
  );
  const rows = [
    [t('Мощность', 'Потужність', 'Output'), t('12 Вт', '12 Вт', '12 W')],
    [t('Подключение', 'Підключення', 'Connectivity'), 'Bluetooth 5.3'],
    [t('Время работы', 'Час роботи', 'Battery life'), t('До 14 часов', 'До 14 годин', 'Up to 14 hours')],
    [t('Зарядка', 'Заряджання', 'Charging'), t('USB-C, 2 часа', 'USB-C, 2 години', 'USB-C, 2 hours')],
    [t('Защита от влаги', 'Захист від вологи', 'Water resistance'), 'IPX6'],
    [
      t('Диаметр × глубина', 'Діаметр × глибина', 'Diameter × depth'),
      t('105 × 44 мм', '105 × 44 мм', '105 × 44 mm'),
    ],
    [t('Вес', 'Вага', 'Weight'), t('210 г', '210 г', '210 g')],
  ];
  document.title = 'Form — Mono S1';
  const tools = `<div class="store-tools">${languagePicker()}<button class="open-bag"><span class="sr-only">${bag} </span>${icon('bag')}<span id="bag-size">${amountInBag()}</span></button>${menuButton()}</div>`;
  const chooser = () =>
    `<div class="swatches" role="group" aria-label="${choose}">${colors.map((c, i) => `<button aria-label="${c}" title="${c}" aria-pressed="${product.color === i}" class="tone ${variants[i]}" data-tone="${i}"></button>`).join('')}<span class="tone-name" aria-live="polite">${colors[product.color]}</span></div>`;
  const buyButton = `<button class="buy action">${add}${icon('plus')}</button>`;
  $('#app').innerHTML = `
  <header class="store-nav" id="top">
    <div>${formLogo}${demoLink()}</div>
    <nav class="site-links" id="nav-links"><a href="#overview">${feature}</a><a href="#specs">${specs}</a><a href="#box">${box}</a></nav>
    ${tools}
  </header>
  <main>
    <section class="product">
      <div class="product-title">
        ${demoLink()}<h1>Mono S1</h1>
        <p>${t('Портативная Bluetooth-колонка<br>с плетёной петлёй', 'Портативна Bluetooth-колонка<br>з плетеною петлею', 'Portable Bluetooth speaker<br>with a braided loop')}</p>
      </div>
      <div class="product-photo">
        ${variants.map((file, i) => `<img alt="${alt(i)}" src="${asset(file + '.webp')}" class="device ${product.color === i ? 'selected' : ''}" aria-hidden="${product.color !== i}" fetchpriority="${product.color === i ? 'high' : 'low'}">`).join('')}
        <button class="expand" aria-label="${t('Рассмотреть крупнее', 'Збільшити фото', 'Enlarge photo')}">${icon('zoom')}</button>
      </div>
      <div class="purchase">
        ${chooser()}
        <div class="purchase-row">${buyButton}<span class="price">${price(unitPrice)}</span></div>
      </div>
    </section>
    <section class="on-the-go" id="overview">
      <img src="${asset('cycling.webp')}" loading="lazy" alt="${t('Колонка на лямке городского рюкзака', 'Колонка на лямці міського рюкзака', 'Speaker clipped to the strap of a backpack')}">
      <div><h2>${t('Два часа у розетки. Четырнадцать в пути.', 'Дві години біля розетки. Чотирнадцять у дорозі.', 'Two hours plugged in. Fourteen on the road.')}</h2>
       <p>${t('Пристегните колонку к лямке рюкзака. Рельефные кнопки на торце легко найти на ощупь, чтобы прибавить громкость или поставить трек на паузу.', 'Пристебніть колонку до лямки рюкзака. Рельєфні кнопки на торці легко знайти навпомацки, щоб додати гучності або поставити трек на паузу.', 'Clip the speaker to your backpack strap. The raised controls on the rim let you change the volume or pause a track by feel.')}</p>
      </div>
    </section>
    <section id="specs" class="specs">
      <div><h2>${specs}</h2>
      ${sample(t('Пример лендинга товара. Здесь укажите реальные характеристики и цену модели.', 'Приклад лендингу товару. Тут вкажіть фактичні характеристики й ціну моделі.', 'Sample product landing page. Add your model’s specifications and price here.'))}
      </div>
      <dl>${rows.map(([name, value]) => `<div class="summary-line"><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
    </section>
    <section id="box" class="box">
      <div><h2>${box}</h2><p>${contents}</p></div>
      <div class="line-up">${variants.map((file, i) => `<button data-pick="${i}" aria-label="${t('Выбрать цвет', 'Обрати колір', 'Select colour')} ${colors[i]}"><img loading="lazy" src="${asset(file + '.webp')}" alt=""><span>${colors[i]}</span></button>`).join('')}</div>
    </section>
   </main>
   ${footer(formLogo, t('Mono S1 — демонстрационная модель', 'Mono S1 — демонстраційна модель', 'Mono S1 is a demonstration model'))}`;
  function chooseColor(i) {
    product.color = i;
    $$('[data-tone]').forEach((tone) =>
      tone.setAttribute('aria-pressed', Number(tone.dataset.tone) === i),
    );
    $$('.tone-name').forEach((label) => (label.textContent = colors[i]));
    $$('.device').forEach((image, index) => {
      image.classList.toggle('selected', i === index);
      image.setAttribute('aria-hidden', i !== index);
    });
    if ($('.detail-view')) {
      $('.detail-view').src = asset(variants[i] + '.webp');
      $('.detail-view').alt = alt(i);
    }
  }
  function connectSwatches(root) {
    $$('[data-tone]', root).forEach(
      (tone) => (tone.onclick = () => chooseColor(Number(tone.dataset.tone))),
    );
  }
  connectSwatches(document);
  $$('[data-pick]').forEach(
    (b) =>
      (b.onclick = () => {
        chooseColor(Number(b.dataset.pick));
        $('#top').scrollIntoView();
        $('[data-tone="' + product.color + '"]').focus({ preventScroll: true });
      }),
  );
  $('.expand').onclick = () => {
    const inspect = t('Увеличить фото', 'Збільшити фото', 'Zoom in');
    const fit = t('Показать целиком', 'Показати повністю', 'Zoom out');
    dialog(
      'Mono S1',
      `<button class="loupe"><img class="detail-view" draggable="false" src="${asset(variants[product.color] + '.webp')}" alt="${alt(product.color)}"><span class="lens-toggle"></span></button>${chooser()}`,
      'detail-modal',
    );
    connectSwatches(modal);
    const loupe = $('.loupe');
    let magnified = true,
      x = 0,
      y = 0,
      anchor = null,
      moved = false;
    function place() {
      const max = loupe.clientWidth * 0.6;
      x = Math.min(max, Math.max(-max, x));
      y = Math.min(max, Math.max(-max, y));
      $('.detail-view').style.transform = magnified ? `translate(${x}px,${y}px) scale(2.2)` : 'none';
    }
    function mode() {
      loupe.setAttribute('aria-label', magnified ? fit : inspect);
      loupe.classList.toggle('magnified', magnified);
      $('.lens-toggle').innerHTML = icon(magnified ? 'minus' : 'plus');
      place();
    }
    loupe.onpointerdown = (e) => {
      if (!magnified) return;
      anchor = [e.clientX, e.clientY, x, y];
      moved = false;
      loupe.setPointerCapture(e.pointerId);
    };
    loupe.onpointermove = (e) => {
      if (!anchor || !magnified) return;
      const dx = e.clientX - anchor[0],
        dy = e.clientY - anchor[1];
      if (Math.hypot(dx, dy) > 4) moved = true;
      if (moved) {
        x = anchor[2] + dx;
        y = anchor[3] + dy;
        place();
      }
    };
    loupe.onpointerup = loupe.onpointercancel = () => {
      anchor = null;
    };
    loupe.onclick = (e) => {
      if (moved && e.detail) {
        moved = false;
        return;
      }
      magnified = !magnified;
      if (magnified && e.detail) {
        const rect = loupe.getBoundingClientRect();
        x = 2.2 * (rect.width / 2 - e.clientX + rect.left);
        y = 2.2 * (rect.height / 2 - e.clientY + rect.top);
      } else {
        x = 0;
        y = 0;
      }
      mode();
    };
    loupe.onkeydown = (e) => {
      if (!magnified || !e.key.startsWith('Arrow')) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft') x += 45;
      if (e.key === 'ArrowRight') x -= 45;
      if (e.key === 'ArrowUp') y += 45;
      if (e.key === 'ArrowDown') y -= 45;
      place();
    };
    mode();
  };
  const count = () => ($('#bag-size').textContent = amountInBag());
  function cart() {
    const rows = product.cart
      .map((qty, i) =>
        qty
          ? `
     <div class="item">
       <img src="${asset(variants[i] + '.webp')}" alt="">
       <div><b>Mono S1</b><span>${colors[i]}</span>${stepper(qty, 1, 99, colors[i], i)}</div>
       <div class="subtotal"><button data-remove="${i}">${t('Убрать', 'Вилучити', 'Remove')}</button><strong id="sum-${i}">${price(qty * unitPrice)}</strong></div>
     </div>`
          : '',
      )
      .join('');
    if (!amountInBag()) {
      dialog(
        bag,
        `<p>${t('Пока пусто. Выберите цвет колонки и добавьте её в корзину.', 'Поки порожньо. Оберіть колір колонки й додайте її до кошика.', 'Your bag is empty. Choose a colour and add the speaker.')}</p><button class="action full" data-close>${t('Вернуться к товару', 'Повернутися до товару', 'Back to product')}</button>`,
        'cart',
      );
      return;
    }
    dialog(
      bag,
      `${rows}
     <p class="total-row">${t('Итого', 'Разом', 'Total')}<strong id="total" aria-live="polite">${price(amountInBag() * unitPrice)}</strong></p>
     ${sample(t('Демонстрационная корзина. Цена указана для примера. Оплата отключена.', 'Демонстраційний кошик. Ціну вказано для прикладу. Оплату вимкнено.', 'Demo bag. Prices are illustrative and no payments will be taken.'))}
     <button class="action full" id="checkout">${t('Пример оформления', 'Приклад оформлення', 'Preview checkout')}</button>
     <button class="shop-more" data-close>${t('Добавить другой цвет', 'Додати інший колір', 'Add another colour')}</button>`,
      'cart',
    );
    $$('[data-stepper]').forEach((el) => {
      const i = Number(el.dataset.stepper);
      watchStepper(el, 1, 99, (qty) => {
        product.cart[i] = qty;
        count();
        $('#sum-' + i).textContent = price(qty * unitPrice);
        $('#total').textContent = price(amountInBag() * unitPrice);
      });
    });
    $$('[data-remove]').forEach(
      (b) =>
        (b.onclick = () => {
          product.cart[b.dataset.remove] = 0;
          count();
          cart();
        }),
    );
    $('#checkout').onclick = () => {
      dialog(
        t('Пример заказа', 'Приклад замовлення', 'Sample order'),
        `
     ${product.cart.map((qty, i) => (qty ? `<div class="summary-line"><span>${colors[i]} × ${qty}</span><strong>${price(unitPrice * qty)}</strong></div>` : '')).join('')}
     <p class="total-row">${t('Итого', 'Разом', 'Total')}<strong>${price(amountInBag() * unitPrice)}</strong></p>
     ${sample(t('Здесь появятся поля доставки и оплаты. Заказ никуда не отправлен.', 'Тут будуть поля для доставки й оплати. Замовлення нікуди не надіслано.', 'Shipping and payment fields go here. No order has been placed.'))}
     <button class="action full" id="return">${t('Вернуться в корзину', 'Повернутися до кошика', 'Back to bag')}</button>`,
        'cart',
      );
      $('#return').onclick = cart;
    };
  }
  $('.open-bag').onclick = cart;
  $('.buy').onclick = () => {
    product.cart[product.color] = Math.min(99, product.cart[product.color] + 1);
    count();
    cart();
  };
}
mount(formPage);
