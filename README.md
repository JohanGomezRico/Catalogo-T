Esta aplicación es un simulador de tienda virtual (MegaStore) que permite simular compras desde el navegador.

## 📁 Estructura del proyecto

CATALOGO-TIENDA/
├── assets/                 # Recursos locales (imágenes de productos)
├── coverage/               # Reportes de cobertura generados automáticamente
│   └── lcov-report/        # Informe visual (index.html) de las pruebas
├── css/
│   └── styles.css          # Estilos modernos y diseño responsive
├── js/
│   ├── app.js              # Controlador principal (Manipulación del DOM)
│   ├── datos.js            # Base de datos de los 20 productos
│   └── logica.js           # Lógica de negocio (funciones puras testeables)
├── node_modules/           # Dependencias de desarrollo (Jest, JSDOM)
├── tests/
│   └── logic.test.js       # Pruebas unitarias para la lógica del carrito
├── .gitignore              # Archivos excluidos de Git (como node_modules)
├── index.html              # Estructura principal de la aplicación
├── package-lock.json       # Historial de versiones de dependencias
├── package.json            # Configuración de Node.js y scripts de testing
└── README.md               # Documentación del proyecto y guía de uso


## 🛠️ Cómo usar la Aplicación

1-Navegación: Utiliza el menú lateral para filtrar productos por categorías (Anime, Tecnología, etc.).

2-Búsqueda: Escribe en la barra superior para buscar productos específicos en tiempo real.

3-Carrito:

Haz clic en los botones de agregar para sumar productos.

Si el producto ya existe, la cantidad se incrementará automáticamente.

Puedes visualizar el total calculado y vaciar el carrito si lo deseas.

4-Persistencia: Los datos del carrito se mantienen incluso si recargas la página gracias al uso de LocalStorage.

##  Cómo correr las Pruebas Unitarias

Para replicar los resultados de cobertura mostrados en el reporte:

Instalar dependencias (si es la primera vez):

Bash
npm install

2-Ejecutar pruebas y generar cobertura:

Bash
npm run test:coverage

Esto generará la tabla informativa que muestra el cumplimiento de los umbrales de Statements, Branch, Functions y Lines.


## ✨ Funcionalidades Principales

Filtro Multicriterio: Capacidad de buscar por texto y categoría simultáneamente.

Gestión de Carrito Inmutable: Las operaciones de agregar y eliminar no modifican el estado anterior, sino que generan uno nuevo.

Cálculo de Totales: Procesamiento automático de precios y cantidades mediante reducciones de arreglos.

Interfaz Dinámica: Actualización del DOM en tiempo real sin recargar la página.

## Conceptos palicados

1. Arquitectura y Estructura de Código
Separación de Responsabilidades: El proyecto divide claramente los datos (datos.js), la lógica de cálculo (logica.js) y la interacción con el usuario (app.js).

Modularidad: Al organizar el código en archivos independientes, facilitas el mantenimiento y permites que la lógica de negocio sea testeable de forma aislada.

Persistencia de Datos: Uso de LocalStorage para asegurar que el estado del carrito se mantenga tras recargar el navegador.

2. Programación Funcional
Funciones Puras: Implementación de funciones en logica.js que no tienen efectos secundarios, facilitando la predictibilidad del código.

Uso de Métodos Declarativos: Aplicación de iteradores modernos como map (para transformar listas), filter (para buscar productos) y reduce (para calcular el total acumulado).

Inmutabilidad: Gestión del estado del carrito evitando mutaciones directas, siguiendo los principios de la programación funcional.

3. Calidad de Software y Testing
Pruebas Unitarias (Unit Testing): Validación de la lógica de negocio mediante Jest, asegurando que cada función cumpla su propósito de forma independiente.

Cobertura de Código (Code Coverage): Medición técnica del porcentaje de código ejecutado durante las pruebas (Functions, Lines, Statements y Branches).

Simulación del Entorno (jsdom): Uso de jsdom para recrear el árbol de nodos de un navegador dentro de Node.js, permitiendo testear la interacción con el HTML.

4. Diseño y Desarrollo Frontend
Maquetación con CSS Moderno: Uso de CSS Grid para la distribución del catálogo en 3 columnas y Flexbox para la alineación de elementos en el header y carrito.

Manipulación Dinámica del DOM: Generación de tarjetas de producto y actualización del resumen de compra en tiempo real mediante JavaScript puro.

Elementos Sticky: (position: sticky;) Aplicación de posicionamiento fijo para las categorías y el carrito, mejorando la usabilidad durante el desplazamiento (scroll).