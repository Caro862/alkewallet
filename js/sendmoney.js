document.addEventListener('DOMContentLoaded', () => {

  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    window.location.href = 'login.html';
    return;
  }

  let saldo = Number(localStorage.getItem('saldo')) || 0;

  const saldoActual = document.getElementById('saldoActual');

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

  if (saldoActual) {
    saldoActual.textContent =
      `$${saldo.toLocaleString('es-CL')}`;
  }

  const formulario =
    document.getElementById('sendMoneyForm');

  formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    const destinatario =
      document.getElementById('recipient').value.trim();

    const amountValue =
      document.getElementById('amount').value.trim();

    function parseAmount(value) {
      if (!value) return 0;
      const cleaned = value
        .replace(/\s/g, '')
        .replace(/\./g, '')
        .replace(/,/g, '.');
      return Math.round((parseFloat(cleaned) || 0) * 100) / 100;
    }

    const monto = parseAmount(amountValue);

    const concepto =
      document.getElementById('concept').value.trim();

    if (!destinatario) {
      showMessage('Debes ingresar un destinatario', 'warning');
      return;
    }

    if (monto <= 0) {
      showMessage('Ingresa un monto válido', 'warning');
      return;
    }

    if (monto > saldo) {
      showMessage('Saldo insuficiente', 'danger');
      return;
    }

    saldo -= monto;

    localStorage.setItem('saldo', saldo);

    let movimientos =
      JSON.parse(localStorage.getItem('movimientos')) || [];

    movimientos.push({
      tipo: 'Transferencia',
      destinatario: destinatario,
      monto: monto,
      concepto: concepto || 'Sin concepto',
      fecha: new Date().toLocaleString('es-CL')
    });

    localStorage.setItem(
      'movimientos',
      JSON.stringify(movimientos)
    );

    if (saldoActual) {
      saldoActual.textContent =
        `$${saldo.toLocaleString('es-CL')}`;
    }

    showMessage(
      `Transferencia realizada a ${destinatario}`,
      'success'
    );

    formulario.reset();

  });

});