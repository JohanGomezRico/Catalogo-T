const { agregarAlCarrito, eliminarDelCarrito, calcularTotal, filtrarProductos } = require('../js/logica.js');

describe('Pruebas de Lógica de Negocio', () => {
    
    test('Debe agregar un producto nuevo al carrito con cantidad 1', () => {
        const carrito = [];
        const producto = { id: 1, nombre: 'PC', precio: 100 };
        const resultado = agregarAlCarrito(carrito, producto);
        expect(resultado).toHaveLength(1);
        expect(resultado[0].cantidad).toBe(1);
    });

    test('Debe incrementar la cantidad si el producto ya existe en el carrito', () => {
        const carrito = [{ id: 1, nombre: 'PC', precio: 100, cantidad: 1 }];
        const producto = { id: 1, nombre: 'PC', precio: 100 };
        const resultado = agregarAlCarrito(carrito, producto);
        expect(resultado[0].cantidad).toBe(2);
    });

    test('Debe eliminar un producto del carrito por su ID', () => {
        const carrito = [{ id: 1, nombre: 'PC', precio: 100, cantidad: 1 }];
        const resultado = eliminarDelCarrito(carrito, 1);
        expect(resultado).toHaveLength(0);
    });

    test('Debe calcular el total de la compra correctamente', () => {
        const carrito = [
            { precio: 100, cantidad: 2 },
            { precio: 50, cantidad: 1 }
        ];
        expect(calcularTotal(carrito)).toBe(250);
    });

    test('Debe filtrar productos por nombre y categoría', () => {
        const productos = [
            { nombre: 'Monitor', categoria: 'Tecnología' },
            { nombre: 'Figura Itachi', categoria: 'Anime' }
        ];
        const filtrados = filtrarProductos(productos, 'Monitor', 'Tecnología');
        expect(filtrados).toHaveLength(1);
        expect(filtrados[0].nombre).toBe('Monitor');
    });
});

// PRUEBA CON JSDOM (Requisito 4 de la guía)
describe('Pruebas de Integración con JSDOM', () => {
    test('Debe manipular el DOM simulado', () => {
        document.body.innerHTML = '<div id="test-div">Hola</div>';
        const div = document.getElementById('test-div');
        div.textContent = 'Cambiado';
        expect(div.textContent).toBe('Cambiado');
    });
});