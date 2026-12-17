// Мобильное меню (экран «Меню — Mobile 390»)
const menu = document.querySelector('.menu');
document.querySelector('[data-menu-open]').addEventListener('click', () => menu.showModal());
document.querySelector('[data-menu-close]').addEventListener('click', () => menu.close());
// при расширении окна до десктопа меню закрывается
matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches) menu.close(); });
