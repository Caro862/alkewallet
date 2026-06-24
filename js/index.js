document.addEventListener('DOMContentLoaded', () => {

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

  const createBtn = document.getElementById('create-account');

  if (createBtn) {

    createBtn.addEventListener('click', (e) => {

      e.preventDefault();

      showMessage(
        'Página en construcción. Próximamente disponible.',
        'warning'
      );

    });

  }

});
