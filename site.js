/* ======== Your settings: edit these ======== */
const PHONE    = '+91 88481 15590';
const WHATSAPP = '918848115590';   // number with country code, digits only
const PRICE    = 'USD 99';        // GulfCheque price per computer, one time
const DOWNLOAD = 'https://github.com/musaddikalik-cell/musaddikalik-cell.github.io/releases/download/v1.0.0/GulfCheque-Setup-1.0.exe';   // GulfCheque setup file
/* =========================================== */
const $$ = s => document.querySelectorAll(s);
const wa = (sel, msg) => $$(sel).forEach(e => {
  e.href = 'https://wa.me/' + WHATSAPP + (msg ? '?text=' + encodeURIComponent(msg) : '');
  e.target = '_blank'; e.rel = 'noopener';
});
wa('[data-wa]');
wa('[data-buy]', 'Hello, I would like to buy GulfCheque.');
$$('[data-dl]').forEach(e => e.href = DOWNLOAD);
wa('[data-mail]', 'Hello, I have a question about GulfCheque.');
$$('[data-tel]').forEach(e => { e.href = 'tel:' + PHONE.replace(/\s/g, ''); e.textContent = PHONE; });
$$('[data-price]').forEach(e => e.textContent = PRICE);
$$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

/* Phone menu: three-line button */
const nav = document.querySelector('nav'), links = nav && nav.querySelector('.links');
if (links) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'burger'; b.innerHTML = '<i></i><i></i><i></i>';
  const set = open => {
    nav.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
    b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const chat = document.createElement('a');
  chat.className = 'btn chat'; chat.textContent = 'Message us on WhatsApp';
  chat.href = 'https://wa.me/' + WHATSAPP; chat.target = '_blank'; chat.rel = 'noopener';
  links.append(chat); links.before(b); nav.classList.add('menu'); set(false);
  b.addEventListener('click', () => set(!nav.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); b.focus(); } });
}

/* Engraved star: the line pattern printed on cheques, drawn around our logo star */
function curve(r) {
  let d = '';
  for (let i = 0; i <= 720; i++) {
    const t = i * Math.PI / 360, q = r(t);
    d += (i ? 'L' : 'M') + (q * Math.cos(t)).toFixed(1) + ' ' + (q * Math.sin(t)).toFixed(1);
  }
  return '<path d="' + d + 'Z"/>';
}
function nova() {
  let a = '', b = '';
  for (let k = 0; k < 10; k++) {
    const p = k * Math.PI / 5;
    a += curve(t => 440 + 50 * Math.cos(24 * t + p));
    a += curve(t => 290 + 92 * Math.cos(8 * t + p));
  }
  for (let k = 1; k <= 11; k++) {
    const s = k * 17;
    b += curve(t => s / Math.pow(Math.pow(Math.abs(Math.cos(t)), .62) + Math.pow(Math.abs(Math.sin(t)), .62), 1 / .62));
  }
  return '<svg viewBox="-500 -500 1000 1000" fill="none" stroke-width="1.3"><g stroke="currentColor" opacity=".6">' + a + '</g><g stroke="#b07d1e" stroke-width="1.8">' + b + '</g></svg>';
}
$$('.nova').forEach(e => e.innerHTML = nova());

/* Sample cheque: amount in words */
const CUR = { SAR: ['Saudi Riyals', 'Halalas', 2], AED: ['UAE Dirhams', 'Fils', 2], KWD: ['Kuwaiti Dinars', 'Fils', 3], BHD: ['Bahraini Dinars', 'Fils', 3], OMR: ['Omani Rials', 'Baisa', 3] };
const ONES = 'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen'.split(' ');
const TENS = '- - Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety'.split(' ');
function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
  for (const [v, w] of [[1e6, 'Million'], [1e3, 'Thousand'], [100, 'Hundred']])
    if (n >= v) return words(Math.floor(n / v)) + ' ' + w + (n % v ? ' ' + words(n % v) : '');
}
const form = document.querySelector('.try');
if (form) {
  const [payee, amount, cur] = form.querySelectorAll('input,select');
  const put = (id, t) => document.getElementById(id).textContent = t;
  const draw = () => {
    const [main, sub, dp] = CUR[cur.value], unit = 10 ** dp;
    const total = Math.round(Math.min(Math.max(parseFloat(amount.value) || 0, 0), 999999999) * unit);
    const whole = Math.floor(total / unit), part = total % unit;
    put('c-payee', payee.value);
    put('c-words', words(whole) + ' ' + main + (part ? ' and ' + words(part) + ' ' + sub : '') + ' Only');
    put('c-amt', (total / unit).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }));
  };
  form.addEventListener('input', draw);
  form.addEventListener('submit', e => e.preventDefault());
  draw();
}
