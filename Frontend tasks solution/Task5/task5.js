
    const toggle = document.querySelector('.theme-toggle');
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      document.body.classList.toggle('light-theme');
    });
