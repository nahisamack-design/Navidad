/* Diapositivas */
const slides = [...document.querySelectorAll('.slide')];
const dotsBox = document.getElementById('dots');
let cur = 0;

slides.forEach((_, i) => {
  const b = document.createElement('b');
  b.onclick = () => go(i);
  dotsBox.appendChild(b);
});

function go(n) {
  cur = Math.max(0, Math.min(slides.length - 1, n));
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === cur);
    s.classList.toggle('past', i < cur);
  });
  [...dotsBox.children].forEach((d, i) => d.classList.toggle('on', i === cur));
  if (slides[cur].dataset.fw) setTimeout(burst, 500);
}
document.getElementById('next').onclick = () => go(cur + 1);
document.getElementById('prev').onclick = () => go(cur - 1);
document.addEventListener('keydown', e => {
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) go(cur + 1);
  if (['ArrowLeft', 'PageUp'].includes(e.key)) go(cur - 1);
});
let x0 = null;
document.addEventListener('touchstart', e => x0 = e.touches[0].clientX);
document.addEventListener('touchend', e => {
  if (x0 === null) return;
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1));
  x0 = null;
});

/* Luces */
const lights = document.querySelector('.lights');
for (let i = 0; i < 24; i++) lights.appendChild(document.createElement('i'));

/* Tradiciones */
const info = {
  food:  ['🍽️', 'Delicious food', 'My family prepares a big Christmas dinner and everybody helps in the kitchen.'],
  gifts: ['🎁', 'Presents', 'We buy Christmas presents for each other and open them together.'],
  deco:  ['🎄', 'Decorations', 'We decorate our homes with lights, a tree and Christmas colors.'],
  fire:  ['🎆', 'Fireworks', 'We burn a lot of fireworks! The sky of Masaya is full of colors.'],
  music: ['🎶', 'Music & laughs', 'We listen to music, laugh and spend time together.']
};
const panel = document.getElementById('panel');
function show(k) {
  const [e, t, d] = info[k];
  panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = '';
  panel.innerHTML = `<span class="em">${e}</span><h3>${t}</h3><p>${d}</p>`;
  if (k === 'fire') burst();
  if (k === 'gifts') sparkle();
}
document.querySelectorAll('.chip').forEach(c => c.onclick = () => {
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
  c.classList.add('on');
  show(c.dataset.k);
});
show('food');

/* Regalo */
const gift = document.getElementById('gift');
function toggleGift() {
  gift.classList.toggle('open');
  if (gift.classList.contains('open')) sparkle();
}
gift.onclick = toggleGift;
gift.onkeydown = e => { if (e.key === 'Enter') toggleGift(); };

/* Nieve */
const sc = document.getElementById('snow'), sx = sc.getContext('2d');
let flakes = [];
function sizeSnow() {
  sc.width = innerWidth; sc.height = innerHeight;
  flakes = Array.from({ length: Math.min(140, innerWidth / 8) }, () => ({
    x: Math.random() * sc.width, y: Math.random() * sc.height,
    r: 1 + Math.random() * 3, v: .4 + Math.random() * 1.2, d: Math.random() * 6.28
  }));
}
sizeSnow(); addEventListener('resize', sizeSnow);
(function snow() {
  sx.clearRect(0, 0, sc.width, sc.height);
  sx.fillStyle = 'rgba(255,255,255,.85)';
  flakes.forEach(f => {
    f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .5;
    if (f.y > sc.height) { f.y = -5; f.x = Math.random() * sc.width; }
    sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7); sx.fill();
  });
  requestAnimationFrame(snow);
})();

/* Fuegos artificiales */
const fc = document.getElementById('fireworks'), fx = fc.getContext('2d');
let parts = [];
function sizeFw() { fc.width = innerWidth; fc.height = innerHeight; }
sizeFw(); addEventListener('resize', sizeFw);
const colors = ['#f2b84b', '#d03a4a', '#4fd1a1', '#6fb6ff', '#ffffff', '#ff8fd0'];

function explode(x, y, n = 70) {
  const c = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, s = 1 + Math.random() * 5;
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c });
  }
}
function burst() {
  for (let i = 0; i < 4; i++)
    setTimeout(() => explode(innerWidth * (.15 + Math.random() * .7), innerHeight * (.12 + Math.random() * .4)), i * 350);
}
function sparkle() {
  explode(innerWidth / 2, innerHeight / 2, 40);
}
document.getElementById('boom').onclick = burst;
document.getElementById('boom2').onclick = burst;

(function loop() {
  fx.clearRect(0, 0, fc.width, fc.height);
  parts = parts.filter(p => p.life > 0);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .99; p.life -= .014;
    fx.globalAlpha = Math.max(p.life, 0);
    fx.fillStyle = p.c;
    fx.beginPath(); fx.arc(p.x, p.y, 2.2, 0, 7); fx.fill();
  });
  fx.globalAlpha = 1;
  requestAnimationFrame(loop);
})();

go(0);