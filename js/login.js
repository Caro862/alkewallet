document.addEventListener('DOMContentLoaded', () => {

  const formulario = document.getElementById('loginForm');

  function showMessage(text, type = 'info') {

    let container = document.getElementById('global-msg');

    if (!container) {

      container = document.createElement('div');
      container.id = 'global-msg';

      container.style.position = 'fixed';
      container.style.top = '1rem';
      container.style.right = '1rem';
      container.style.zIndex = '1050';

      document.body.appendChild(container);
    }

    container.innerHTML = `
      <div class="alert alert-${type} shadow-sm">
        ${text}
      </div>
    `;

    setTimeout(() => {
      container.innerHTML = '';
    }, 3000);
  }

  formulario?.addEventListener('submit', (e) => {

    e.preventDefault();

    const correo =
      document.getElementById('email').value.trim();

    const password =
      document.getElementById('password').value;

    if (!correo || !password) {
      showMessage(
        'Completa correo y contraseña',
        'warning'
      );
      return;
    }

    if (
      correo === 'usuario@aw.com' &&
      password === '123456'
    ) {

      localStorage.setItem('usuario', correo);

      if (!localStorage.getItem('saldo')) {
        localStorage.setItem('saldo', 100000);
      }

      showMessage(
        'Inicio de sesión correcto',
        'success'
      );

      setTimeout(() => {
        window.location.href = 'menu.html';
      }, 1500);

    } else {

      showMessage(
        'Correo o contraseña incorrectos',
        'danger'
      );

    }

  });

});