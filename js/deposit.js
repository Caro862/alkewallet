document.addEventListener('DOMContentLoaded', () => {

  const usuario = localStorage.getItem('usuario');

  if (!usuario) {

    window.location.href = 'login.html';
    return;

  }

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
    container.innerHTML = `\n      <div class="alert alert-${type} shadow-sm">\n        ${text}\n      </div>\n    `;
    setTimeout(() => {
      container.innerHTML = '';
    }, 3000);
  }

  const saldoActual =
    document.getElementById('saldoActual');

  let saldo =
    Number(localStorage.getItem('saldo')) || 0;

  saldoActual.textContent =
    `$${saldo.toLocaleString('es-CL')}`;

  const formulario =
    document.getElementById('depositForm');

  formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    const monto =
      Number(document.getElementById('amount').value);

    const metodo =
      document.getElementById('method').value;

    if (monto <= 0) {

      showMessage('Ingresa un monto válido', 'warning');
      return;

    }

    if (!metodo) {

      showMessage('Selecciona un método de pago', 'warning');
      return;

    }

    saldo += monto;

    localStorage.setItem('saldo', saldo);

    saldoActual.textContent =
      `$${saldo.toLocaleString('es-CL')}`;

    let movimientos =
      JSON.parse(localStorage.getItem('movimientos')) || [];

    movimientos.push({
      tipo: 'Depósito',
      monto: monto,
      fecha: new Date().toLocaleString('es-CL')
    });

    localStorage.setItem(
      'movimientos',
      JSON.stringify(movimientos)
    );

    showMessage('Depósito realizado correctamente', 'success');

    formulario.reset();

  });

});


