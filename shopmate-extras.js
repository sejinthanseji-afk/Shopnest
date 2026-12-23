/* SHOPMATE extra sections. Add before </body>: <script src="shopmate-extras.js"></script> */
(function () {
  // Change names, prices, stock and image paths to match your BMC.
  const products = [
    {n:'Canvas Sneakers', c:'Fashion', p:4500, i:'👟', img:'', r:4.5, s:'In stock', f:'Rubber sole, sizes 36–44', b:'Comfortable for daily wear'},
    {n:'Wireless Earbuds', c:'Electronics', p:6900, i:'🎧', img:'', r:4.3, s:'In stock', f:'Bluetooth, charging case', b:'Hands-free calls and music'},
    {n:'Smart Watch', c:'Electronics', p:8500, i:'⌚', img:'', r:4.1, s:'Only 5 left', f:'Step counter, call alerts', b:'Helps you track activity'},
    {n:'Herbal Face Care Set', c:'Beauty & Care', p:3200, i:'🧴', img:'', r:4.6, s:'In stock', f:'Cleanser, toner, cream', b:'A simple daily routine'},
    {n:'Desk Lamp', c:'Home & Living', p:2800, i:'💡', img:'', r:4.4, s:'In stock', f:'LED, adjustable neck', b:'Clear light for study'},
    {n:'Cotton Tote Bag', c:'Fashion', p:1500, i:'👜', img:'', r:4.2, s:'Out of stock', f:'Washable, inner pocket', b:'Reusable and roomy'}
  ];
  const money = v => 'LKR ' + v.toLocaleString('en-LK');
  const card = (h, t) => `<article class="sx-card"><h3>${h}</h3>${t}</article>`;
  const section = (id, title, body) => `<section id="${id}" class="sx"><div class="sx-wrap"><h2>${title}</h2>${body}</div></section>`;

  const html =
    section('catalogue', 'Product details',
      `<div class="sx-grid">${products.map((x, k) => card(x.n,
        `<div class="sx-img">${x.img ? `<img src="${x.img}" alt="${x.n}">` : x.i}</div>
         <p>${x.c}</p><p><strong>${money(x.p)}</strong>, rated ${x.r}/5</p>
         <p>Features: ${x.f}</p><p>Benefit: ${x.b}</p><p>Availability: ${x.s}</p>
         <label><input type="checkbox" class="sx-pick" value="${k}"> Compare</label>`)).join('')}</div>
       <div id="sx-compare" class="sx-scroll" aria-live="polite">Tick two or three products to compare them.</div>`) +
    section('recommend', 'Recommended for you',
      `<label>I am interested in <select id="sx-interest">${[...new Set(products.map(x => x.c))].map(c => `<option>${c}</option>`).join('')}</select></label>
       <p id="sx-rec" aria-live="polite"></p>`) +
    section('payment-process', 'How payment works',
      `<ol><li>Add products to your shopping bag.</li><li>Enter your name, address and phone number at checkout.</li>
       <li>Choose card, online banking, digital wallet or cash on delivery.</li><li>Place the order and receive a demo order ID.</li>
       <li>Use the order ID to track delivery.</li></ol><p>This is a demonstration. No money is collected.</p>`) +
    section('marketing', 'Our digital marketing plan',
      `<div class="sx-grid">${
        card('Social media', '<p>Three posts a week on Facebook, Instagram and TikTok: product videos, group deals and customer stories.</p>') +
        card('Digital advertising', '<p>Meta and Google Search ads aimed at Sri Lankan shoppers aged 18–40, with retargeting for abandoned bags.</p>') +
        card('SEO', '<p>Clear page titles, product keywords such as “online shopping Sri Lanka”, image alt text and fast mobile pages.</p>') +
        card('Email marketing', '<p>Welcome email, weekly offers, abandoned-bag reminders and birthday discounts for subscribers.</p>') +
        card('Promotions', '<p>Up to 20% off group deals, seasonal sales and referral rewards.</p>')}</div>`) +
    section('loyalty', 'SHOPMATE Rewards',
      `<p>Earn 1 point for every LKR 100 spent. 100 points give LKR 200 off.</p>
       <label>Order value (LKR) <input id="sx-spend" type="number" min="0" step="100" value="5000"></label><p id="sx-points" aria-live="polite"></p>`) +
    section('blog', 'From our blog',
      `<div class="sx-grid">${
        card('How to save with group buying', '<p>Pick a deal, share it with friends early, and check the target before the offer ends.</p>') +
        card('Staying safe when paying online', '<p>Never share your OTP, check the website address and keep your order receipt.</p>') +
        card('Choosing wireless earbuds', '<p>Compare battery life, fit, microphone quality and warranty before buying.</p>')}</div>`);

  const style = document.createElement('style');
  style.textContent = `
  .sx{background:#f6f5fb;color:#17152f;padding:48px 20px;border-bottom:1px solid #dcd9ea}
  .sx-wrap{max-width:1100px;margin:auto}.sx h2{margin:0 0 20px;color:#17152f}
  .sx h3{margin:0 0 8px;color:#17152f}.sx p,.sx li{color:#17152f;line-height:1.6}
  .sx-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
  .sx-card{background:#fff;border:1px solid #dcd9ea;border-radius:12px;padding:18px}
  .sx-img{font-size:64px;text-align:center}.sx-img img{width:100%;height:160px;object-fit:cover}
  .sx input,.sx select{font:inherit;padding:6px;max-width:100%}
  .sx-scroll{overflow-x:auto;margin-top:20px}.sx table{border-collapse:collapse;background:#fff}
  .sx td,.sx th{border:1px solid #dcd9ea;padding:8px;text-align:left;min-width:110px}`;
  document.head.appendChild(style);

  const box = document.createElement('div');
  box.innerHTML = html;
  const contact = document.getElementById('contact');
  if (contact) contact.before(box); else document.body.appendChild(box);

  const $ = id => document.getElementById(id);
  box.addEventListener('change', e => {
    if (!e.target.classList.contains('sx-pick')) return;
    let picked = [...box.querySelectorAll('.sx-pick:checked')];
    if (picked.length > 3) { e.target.checked = false; picked = picked.filter(x => x !== e.target); }
    const list = picked.map(x => products[x.value]);
    const row = (label, get) => `<tr><th>${label}</th>${list.map(x => `<td>${get(x)}</td>`).join('')}</tr>`;
    $('sx-compare').innerHTML = list.length < 2 ? 'Tick two or three products to compare them.' :
      `<table>${row('Product', x => x.n) + row('Price', x => money(x.p)) + row('Rating', x => x.r) + row('Features', x => x.f) + row('Availability', x => x.s)}</table>`;
  });
  const recommend = () => $('sx-rec').textContent = products
    .filter(x => x.c === $('sx-interest').value && x.s !== 'Out of stock')
    .map(x => `${x.n} (${money(x.p)})`).join(', ');
  const points = () => {
    const n = Math.floor(Math.max(0, Number($('sx-spend').value)) / 100);
    $('sx-points').textContent = `You would earn ${n} points.`;
  };
  $('sx-interest').addEventListener('change', recommend);
  $('sx-spend').addEventListener('input', points);
  recommend(); points();
})();
