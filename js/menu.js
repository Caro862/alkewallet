document.addEventListener('DOMContentLoaded', () => {

  const usuario =
    localStorage.getItem('usuario');

  if (!usuario) {

    window.location.href = 'login.html';
    return;

  }

  const saldo =
    Number(localStorage.getItem('saldo')) || 0;

  const saldoActual =
    document.getElementById('saldoActual');

  if (saldoActual) {

    saldoActual.textContent =
      `Saldo: $${saldo.toLocaleString('es-CL')}`;

  }

  document
    .getElementById('sendMoneyButton')
    ?.addEventListener('click', () => {

      window.location.href =
        'sendmoney.html';

    });

  document
    .getElementById('transactionsButton')
    ?.addEventListener('click', () => {

      window.location.href =
        'transactions.html';

    });

  document
    .getElementById('depositButton')
    ?.addEventListener('click', () => {

      window.location.href =
        'deposit.html';

    });

  document
    .getElementById('logoutButton')
    ?.addEventListener('click', () => {

      localStorage.removeItem('usuario');
      window.location.href = 'login.html';

    });

});