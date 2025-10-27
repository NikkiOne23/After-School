const btn = document.getElementById('burgerBtn');
    const menu = document.getElementById('navMenu');

    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      btn.textContent = isOpen ? 'Close' : 'Menu';
    });