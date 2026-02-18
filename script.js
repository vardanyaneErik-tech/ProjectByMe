const navMenu = document.getElementById('navMenu');

if (navMenu) {
  const items = navMenu.querySelectorAll('.nav-item');

  const underline = document.createElement('div');
  underline.classList.add('underline');
  navMenu.appendChild(underline);

  const activeItem = navMenu.querySelector('.nav-item.active');

  if (activeItem) {
    underline.style.width = `${activeItem.offsetWidth}px`;
    underline.style.left = `${activeItem.offsetLeft}px`;
  }

  items.forEach(item => {
    item.addEventListener('click', (e) => {

      underline.style.transform = 'scaleX(0.05)';

      setTimeout(() => {
        underline.style.left = `${item.offsetLeft}px`;
        underline.style.width = `${item.offsetWidth}px`;
        underline.style.transform = 'scaleX(1)';
      }, 150);

      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });
}