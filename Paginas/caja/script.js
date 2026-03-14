const productos = [
    { id: 1, nombre: "Empanada", precio: 1.50, foto: "Imagenes/Empanadas.jpg" },
    { id: 2, nombre: "Tequeños de queso", precio: 2.00, foto: "Imagenes/Tequeños de Queso.jpg" },
    { id: 3, nombre: "Hamburguesa", precio: 2.00, foto: "Imagenes/Hamburguesa.jpg" },
    { id: 4, nombre: "Cafe", precio: 2.00, foto: "Imagenes/Cafe.jpg" },
    { id: 5, nombre: "Coca Cola", precio: 2.00, foto: "Imagenes/Coca Cola.jpg" },
];

// Estado del carrito
let carrito = [];
let historialVentas = [];

// Elementos del DOM
const productosCatalogo = document.getElementById('productosCatalogo');
const listaCarrito = document.getElementById('listaCarrito');
const totalCarrito = document.getElementById('totalCarrito');
const mensajeCaja = document.getElementById('mensajeCaja');
const historialVentasDiv = document.getElementById('historialVentas');
const btnCobrar = document.getElementById('btnCobrar');
const btnLimpiar = document.getElementById('btnLimpiar');

// Mostrar productos en el catálogo
function mostrarCatalogo() {
    productosCatalogo.innerHTML = '';
    productos.forEach(producto => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        card.innerHTML = `
            <img src="${producto.foto}" alt="${producto.nombre}" onerror="this.src='https://via.placeholder.com/120?text=Error'">
            <h3>${producto.nombre}</h3>
            <div class="precio">Bs ${producto.precio.toFixed(2)}</div>
            <button class="btn-agregar-carrito" data-id="${producto.id}">➕ Agregar</button>
        `;
        productosCatalogo.appendChild(card);
    });

    // Agregar eventos a los botones
    document.querySelectorAll('.btn-agregar-carrito').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            agregarAlCarrito(id);
        });
    });
}

// Agregar producto al carrito
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (producto) {
        carrito.push({ ...producto });
        actualizarCarrito();
        mostrarMensaje(`✅ ${producto.nombre} agregado`, 'exito');
    }
}

// Actualizar la vista del carrito
function actualizarCarrito() {
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<li style="text-align:center; color:#999;">Carrito vacío</li>';
        totalCarrito.textContent = '0.00';
        return;
    }

    let html = '';
    let total = 0;

    carrito.forEach((item, index) => {
        total += item.precio;
        html += `
            <li>
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-precio">Bs ${item.precio.toFixed(2)}</span>
                <button class="btn-eliminar-item" data-index="${index}">×</button>
            </li>
        `;
    });

    listaCarrito.innerHTML = html;
    totalCarrito.textContent = total.toFixed(2);

    // Eventos para botones eliminar
    document.querySelectorAll('.btn-eliminar-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index);
            eliminarDelCarrito(index);
        });
    });
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
    if (index >= 0 && index < carrito.length) {
        const eliminado = carrito[index].nombre;
        carrito.splice(index, 1);
        actualizarCarrito();
        mostrarMensaje(`🗑️ ${eliminado} eliminado`, 'exito');
    }
}

// Procesar cobro
function procesarCobro() {
    if (carrito.length === 0) {
        mostrarMensaje('❌ No hay productos en el carrito', 'error');
        return;
    }

    const total = carrito.reduce((sum, item) => sum + item.precio, 0);
    const venta = {
        fecha: new Date().toLocaleTimeString(),
        items: [...carrito],
        total: total
    };

    historialVentas.push(venta);
    actualizarHistorial();

    //  Guardar el total antes de limpiar el carrito
    const totalVenta = total.toFixed(2);
    
    // Limpiar carrito
    carrito = [];
    actualizarCarrito();
    
    //  Mostrar mensaje de recibo
    mostrarRecibo(totalVenta);
}

//   Mostrar recibo
function mostrarRecibo(total) {
    // Crear elemento de recibo
    const reciboDiv = document.createElement('div');
    reciboDiv.className = 'recibo';
    reciboDiv.innerHTML = `
        <div class="recibo-contenido">
            <h3>🧾 Recibo de Compra</h3>
            <p>Gracias por su compra</p>
            <p class="recibo-total">Total: Bs ${total}</p>
            <p class="recibo-fecha">${new Date().toLocaleString()}</p>
            <button onclick="this.parentElement.parentElement.remove()">Cerrar</button>
        </div>
    `;
    
    // Agregar al body
    document.body.appendChild(reciboDiv);
    
    // Desaparece automáticamente después de 5 segundos
    setTimeout(() => {
        if (reciboDiv.parentElement) {
            reciboDiv.remove();
        }
    }, 5000);
}

// Actualizar historial de ventas
function actualizarHistorial() {
    if (historialVentas.length === 0) {
        historialVentasDiv.innerHTML = '<div class="historial-item">No hay ventas registradas</div>';
        return;
    }

    let html = '';
    historialVentas.slice().reverse().forEach(venta => {
        html += `
            <div class="historial-item">
                <strong>${venta.fecha}</strong> - Bs ${venta.total.toFixed(2)} (${venta.items.length} productos)
            </div>
        `;
    });
    historialVentasDiv.innerHTML = html;
}

// Mostrar mensajes temporales
function mostrarMensaje(texto, tipo) {
    mensajeCaja.textContent = texto;
    mensajeCaja.className = `mensaje ${tipo}`;
    setTimeout(() => {
        mensajeCaja.textContent = '';
        mensajeCaja.className = 'mensaje';
    }, 3000);
}

// Eventos principales
document.addEventListener('DOMContentLoaded', () => {
    mostrarCatalogo();
    actualizarCarrito();
    actualizarHistorial();
});

btnCobrar.addEventListener('click', procesarCobro);

btnLimpiar.addEventListener('click', () => {
    if (carrito.length > 0) {
        carrito = [];
        actualizarCarrito();
        mostrarMensaje('🧹 Carrito limpiado', 'exito');
    }
});