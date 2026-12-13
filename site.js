const theme = document.querySelector('#theme');
const root = document.documentElement;
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.onclick = () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', dark);
  try { localStorage.setItem('gx-theme', root.dataset.theme); } catch {}
};

const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
function activeLink() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const index = atBottom ? sections.length - 1 : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= 115));
  links.forEach((link, n) => {
    if (index === n) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', activeLink, {passive:true});
activeLink();

const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const papers = document.querySelectorAll('[data-kind]');
filters.hidden = false;
buttons.forEach(button => button.onclick = () => {
  const type = button.dataset.select;
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  papers.forEach(p => { p.hidden = type !== '-1' && p.dataset.kind !== type; });
});
