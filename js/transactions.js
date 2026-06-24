document.addEventListener('DOMContentLoaded', () => {

  const usuario = localStorage.getItem('usuario');

  if (!usuario) {
    window.location.href = 'login.html';
    return;
  }

  const movimientos =
    JSON.parse(localStorage.getItem('movimientos')) || [];

  const saldo =
    Number(localStorage.getItem('saldo')) || 0;

  let ingresos = 0;
  let egresos = 0;

  movimientos.forEach(mov => {

    if (mov.tipo === 'Depósito') {
      ingresos += Number(mov.monto);
    }

    if (mov.tipo === 'Transferencia') {
      egresos += Number(mov.monto);
    }

  });

  document.getElementById('ingresosTotal').textContent =
    `+$${ingresos.toLocaleString('es-CL')}`;

  document.getElementById('egresosTotal').textContent =
    `-$${egresos.toLocaleString('es-CL')}`;

  document.getElementById('saldoTotal').textContent =
    `$${saldo.toLocaleString('es-CL')}`;

  document.getElementById('cantidadTransacciones').textContent =
    movimientos.length;

  const lista =
    document.getElementById('transactionList');

  lista.innerHTML = '';

  if (movimientos.length === 0) {

    lista.innerHTML = `
      <div class="alert alert-light">
        No existen movimientos registrados.
      </div>
    `;

    return;
  }

  movimientos.reverse().forEach(mov => {

    const tipoClase =
      mov.tipo === 'Depósito'
        ? 'income'
        : 'expense';

    const signo =
      mov.tipo === 'Depósito'
        ? '+'
        : '-';

    lista.innerHTML += `
      <div class="transaction-item ${tipoClase}">
        <div class="d-flex justify-content-between align-items-center">

          <div>

            <h6 class="mb-1 fw-bold">
              ${mov.tipo}
            </h6>

            <small class="text-muted">
              ${mov.destinatario || 'Movimiento en cuenta'}
            </small>

            <p class="text-muted small mb-0">
              ${mov.fecha}
            </p>

          </div>

          <div class="text-end">

            <span class="badge ${
              mov.tipo === 'Depósito'
                ? 'badge-income'
                : 'badge-expense'
            }">

              ${signo}$${Number(mov.monto)
                .toLocaleString('es-CL')}

            </span>

          </div>

        </div>
      </div>
    `;

  });

  const backButton =
    document.getElementById('backButton');

  backButton?.addEventListener('click', () => {

    window.location.href = 'menu.html';

  });

});