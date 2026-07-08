// Nombre y apellidos: [Asjad bashir]


const botonmenu = document.getElementById('menu-toggle');
const navegacion = document.getElementById('navegacion');

function mostrarMenu() {
  navegacion.classList.toggle('abierto');

  if (navegacion.classList.contains('abierto')) {
    botonmenu.textContent = 'x Cerrar';
  } else {
    botonmenu.textContent = '☰ Menú';
  }
}

botonmenu.addEventListener('click', mostrarMenu);