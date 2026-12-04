//en el momento que se publico esto no esta completo el codigo de uno.js para que funcionaran los botones de compra o apartado de uno-html

//el codigo de uno se actualizo a la version mas reciente
const lista = document.getElementById('lista-carrito');
const total = document.getElementById('total');
let carrito = [];

function mostrarCarrito() {
    lista.innerHTML = carrito.length ? '' : '<p>Tu carrito está vacío.</p>';

    carrito.forEach(function(producto, indice) {
        const fila = document.createElement('div');
        fila.className = 'producto-carrito';
        fila.textContent = producto.nombre + ' - $' + producto.precio + ' pesos ';

        const quitar = document.createElement('button');
        quitar.textContent = 'Quitar';
        quitar.addEventListener('click', function() {
            carrito.splice(indice, 1);
            mostrarCarrito();
        });

        fila.appendChild(quitar);
        lista.appendChild(fila);
    });

    const suma = carrito.reduce((acumulado, p) => acumulado + p.precio, 0);
    total.textContent = 'Total: $' + suma + ' pesos';
}

// Agregar productos
document.querySelectorAll('.btn-agregar').forEach(function(boton) {
    boton.addEventListener('click', function() {
        const tarjeta = boton.closest('.card');
        carrito.push({
            nombre: tarjeta.querySelector('.card-title').textContent,
            precio: Number(tarjeta.dataset.price)
        });
        mostrarCarrito();
    });
});

document.getElementById('vaciar-carrito').addEventListener('click', function() {
    carrito = [];
    mostrarCarrito();
});

document.getElementById('finalizar-compra').addEventListener('click', function() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    alert('¡Gracias por tu compra! ' + total.textContent);
    carrito = [];
    mostrarCarrito();
});
