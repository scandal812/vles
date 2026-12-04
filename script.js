// задержки появления из data-d (в разметке нет inline-стилей, AI-RULES §0)
document.querySelectorAll('[data-d]').forEach((el) => el.style.setProperty('--d', el.dataset.d + 'ms'));

// появление блоков при прокрутке
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.rise').forEach((el) => { if (!el.closest('.hero')) io.observe(el); });
requestAnimationFrame(() => document.querySelectorAll('.hero .rise').forEach((el) => el.classList.add('is-in')));

// шапка становится плотной после первого экрана
const bar = document.querySelector('.bar');
const onScroll = () => bar.classList.toggle('is-solid', scrollY > innerHeight * 0.6);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Сигнатура: «Вечер в лесу». Наведение или клик по шагу меняет фото; пока блок на экране и мышь не на шагах, идут сами по кругу
const steps = [...document.querySelectorAll('.step')];
const shots = [...document.querySelectorAll('.evening__media img')];
let cur = 0, timer = 0;
const setStep = (n) => {
  cur = n;
  steps.forEach((s, i) => s.classList.toggle('is-on', i === n));
  shots.forEach((s, i) => s.classList.toggle('is-on', i === n));
};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const play = () => { if (!reduce && !timer) timer = setInterval(() => setStep((cur + 1) % steps.length), 4500); };
const stop = () => { clearInterval(timer); timer = 0; };
steps.forEach((s, i) => {
  const btn = s.querySelector('button');
  btn.addEventListener('mouseenter', () => { stop(); setStep(i); });
  btn.addEventListener('focus', () => { stop(); setStep(i); });
  btn.addEventListener('click', () => { stop(); setStep(i); });
});
document.querySelector('.evening ol').addEventListener('mouseleave', play);
new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.5 }).observe(document.querySelector('.evening'));
console.assert(steps.length === shots.length, 'шагов и фото в «Вечере» должно быть поровну');

// Cookie: при первом заходе; согласие запоминаем
const cookie = document.querySelector('.cookie');
let agreed = false;
try { agreed = localStorage.getItem('vles-cookie') === '1'; } catch (e) { /* приватный режим */ }
if (!agreed) setTimeout(() => { cookie.hidden = false; }, 1800);
cookie.querySelector('.cookie__ok').addEventListener('click', () => {
  cookie.hidden = true;
  try { localStorage.setItem('vles-cookie', '1'); } catch (e) { /* приватный режим */ }
});
