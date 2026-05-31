// Script.js - Funcionalidades interactivas

// Carrito de compras
let carrito = [];

// Agregar productos al carrito
const botonesAgregar = document.querySelectorAll('.btn-secondary');

botonesAgregar.forEach((boton) => {
    boton.addEventListener('click', function() {
        const producto = this.closest('.producto');
        const nombre = producto.querySelector('h3').textContent;
        const precio = producto.querySelector('.precio').textContent;
        
        carrito.push({ nombre, precio });
        
        // Efecto visual
        this.textContent = '✓ Agregado';
        this.style.backgroundColor = '#4A9B7F';
        
        setTimeout(() => {
            this.textContent = 'Agregar al carrito';
            this.style.backgroundColor = '';
        }, 2000);
        
        console.log('Producto agregado:', nombre);
        console.log('Carrito actual:', carrito);
    });
});

// Scroll suave para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mensaje en consola
console.log('¡Bienvenido a ZapaShop! Página de zapatillas cargada correctamente.');
