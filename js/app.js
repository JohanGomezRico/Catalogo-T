// --- 1. Estado Inicial ---
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// --- 2. Selectores del DOM ---
const contenedorProductos = document.getElementById('contenedor-productos');
const itemsCarritoDiv = document.getElementById('items-carrito');
const totalSpan = document.getElementById('total-carrito');
const contadorCarrito = document.getElementById('contador-carrito');
const btnVaciar = document.getElementById('vaciar-carrito');
const inputBusqueda = document.getElementById('input-busqueda');

// --- 3. Funciones de Renderizado ---

// Dibujar los productos en el catálogo
function renderizarProductos(lista) {
    contenedorProductos.innerHTML = '';
    if (lista.length === 0) {
        contenedorProductos.innerHTML = '<p class="sin-resultados">No se encontraron productos.</p>';
        return;
    }

    lista.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.imagen}" alt="${p.nombre}">
            <div class="card-info">
                <span class="categoria-tag">${p.categoria}</span>
                <h4>${p.nombre}</h4>
                <p class="precio">$${p.precio.toLocaleString()}</p>
                <button onclick="manejadorAgregar(${p.id})" class="btn-agregar">Agregar al carrito</button>
            </div>
        `;
        contenedorProductos.appendChild(card);
    });
}

// Dibujar el carrito a la derecha
function actualizarInterfazCarrito() {
    // Guardar en LocalStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Limpiar contenedor
    itemsCarritoDiv.innerHTML = '';

    if (carrito.length === 0) {
        itemsCarritoDiv.innerHTML = '<p class="carrito-vacio">El carrito está vacío</p>';
    } else {
        carrito.forEach(item => {
            const div = document.createElement('div');
            div.className = 'item-carrito';
            div.innerHTML = `
                <div class="item-info">
                    <strong>${item.nombre}</strong>
                    <p>${item.cantidad} x $${item.precio.toLocaleString()}</p>
                </div>
                <button class="btn-quitar" onclick="manejadorQuitar(${item.id})">✕</button>
            `;
            itemsCarritoDiv.appendChild(div);
        });
    }

    // Actualizar Total y Contador
    totalSpan.innerText = calcularTotal(carrito).toLocaleString();
    contadorCarrito.innerText = carrito.reduce((acc, item) => acc + item.cantidad, 0);
}

// --- 4. Manejadores de Eventos (Handlers) ---

// Función para el botón "Agregar"
window.manejadorAgregar = (id) => {
    const producto = productos.find(p => p.id === id);
    carrito = agregarAlCarrito(carrito, producto); // Usamos la lógica de logica.js
    actualizarInterfazCarrito();
};

// Función para el botón "X" (Quitar)
window.manejadorQuitar = (id) => {
    carrito = eliminarDelCarrito(carrito, id); // Usamos la lógica de logica.js
    actualizarInterfazCarrito();
};

// Botón Vaciar Carrito
btnVaciar.addEventListener('click', () => {
    if (confirm('¿Estás seguro de que deseas vaciar todo el carrito?')) {
        carrito = [];
        actualizarInterfazCarrito();
    }
});

// Botón Finalizar Compra
document.querySelector('.btn-comprar').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    alert(`¡Gracias por tu compra! Total: $${calcularTotal(carrito).toLocaleString()}`);
    carrito = [];
    actualizarInterfazCarrito();
});

// Barra de Búsqueda
inputBusqueda.addEventListener('input', (e) => {
    const termino = e.target.value;
    const filtrados = filtrarProductos(productos, termino, 'todos');
    renderizarProductos(filtrados);
});

// Categorías (Sidebar)
document.querySelectorAll('#lista-categorias li').forEach(li => {
    li.addEventListener('click', () => {
        // Quitar clase activa de otros
        document.querySelectorAll('#lista-categorias li').forEach(l => l.classList.remove('active'));
        li.classList.add('active');
        
        const cat = li.getAttribute('data-categoria');
        const filtrados = filtrarProductos(productos, '', cat);
        renderizarProductos(filtrados);
    });
});

// --- 5. Inicio de la App ---
renderizarProductos(productos);
actualizarInterfazCarrito();