/**
 * Funciones puras para facilitar Unit Testing
 */

// Agregar al carrito (no modifica el original, retorna uno nuevo - Programación Funcional)
const agregarAlCarrito = (carrito, producto) => {
    const existe = carrito.find(item => item.id === producto.id);
    if (existe) {
        return carrito.map(item =>
            item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
    }
    return [...carrito, { ...producto, cantidad: 1 }];
};

// --- NUEVA FUNCIÓN: Disminuir cantidad ---
const disminuirCantidad = (carrito, id) => {
    const item = carrito.find(p => p.id === id);
    
    // Si el producto tiene más de 1, restamos una unidad
    if (item && item.cantidad > 1) {
        return carrito.map(p => 
            p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p
        );
    }
    // Si la cantidad es 1 y le dan a "-", lo eliminamos completamente
    return eliminarDelCarrito(carrito, id);
};

// Eliminar del carrito
const eliminarDelCarrito = (carrito, id) => {
    return carrito.filter(item => item.id !== id);
};

// Calcular total
const calcularTotal = (carrito) => {
    return carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
};

// Filtrar productos
const filtrarProductos = (productos, termino, categoria) => {
    return productos.filter(p => {
        const coincideNombre = p.nombre.toLowerCase().includes(termino.toLowerCase());
        const coincideCat = categoria === 'todos' || p.categoria === categoria;
        return coincideNombre && coincideCat;
    });
};

// Exportar para las pruebas (solo si estamos en entorno Node/Jest)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        agregarAlCarrito, 
        eliminarDelCarrito, 
        calcularTotal, 
        filtrarProductos,
        disminuirCantidad // <--- Agregado a la exportación
    };
}