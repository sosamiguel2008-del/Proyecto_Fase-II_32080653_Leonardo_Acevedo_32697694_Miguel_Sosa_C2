let productos = [];

productos.push(
    { 
        nombre: "Empanadas Criollas", 
        precio: 1.50, 
        foto: "Imagenes/Empanadas.jpg" 
    },
    { 
        nombre: "Tequeños de Queso", 
        precio: 2.00, 
        foto: "Imagenes/Tequeños de Queso.jpg" 
    },
    { 
        nombre: "Hamburguesa", 
        precio: 2.00, 
        foto: "Imagenes/Hamburguesa.jpg" 
    },
    { 
        nombre: "Cafe", 
        precio: 2.00, 
        foto: "Imagenes/Cafe.jpg" 
    },
    { 
        nombre: "Coca cola", 
        precio: 2.00, 
        foto: "Imagenes/Coca Cola.jpg" 
    },
);

function mostrarProductos() {
    const listaProductos = document.getElementById('listaProductos');
    if (!listaProductos) return;
    
    if (productos.length === 0) {
        listaProductos.innerHTML = '<li class="vacio">No hay productos en el menú</li>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < productos.length; i++) {
        const prod = productos[i];
        html += `
            <li class="producto-item">
                <div class="producto-info">
                    <img src="${prod.foto}" alt="${prod.nombre}" onerror="this.src='https://via.placeholder.com/50?text=Error'">
                    <div class="producto-detalles">
                        <strong>${prod.nombre}</strong>
                        <span>Bs ${prod.precio.toFixed(2)}</span>
                    </div>
                </div>
            </li>
        `;
    }
    
    listaProductos.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    let productosSection = document.querySelector('.productos');
    
    if (!productosSection) {
        productosSection = document.createElement('section');
        productosSection.className = 'productos';
        productosSection.innerHTML = `
            <h2>📋 Productos actuales</h2>
            <ul id="listaProductos" class="lista-productos"></ul>
        `;
        container.appendChild(productosSection);
    }
    
    mostrarProductos();
    
    const btnAgregar = document.getElementById('btnAgregar');
    if (btnAgregar) {
        btnAgregar.addEventListener('click', function() {
            const nombre = document.getElementById('nombreProducto')?.value.trim();
            const precio = parseFloat(document.getElementById('precioProducto')?.value);
            const foto = document.getElementById('urlFoto')?.value.trim();
            const mensajeAgregar = document.getElementById('mensajeAgregar');
            
            if (!nombre) {
                mensajeAgregar.innerHTML = '❌ El nombre es obligatorio';
                mensajeAgregar.className = 'mensaje error';
                return;
            }
            
            if (isNaN(precio) || precio <= 0) {
                mensajeAgregar.innerHTML = '❌ El precio debe ser mayor a 0';
                mensajeAgregar.className = 'mensaje error';
                return;
            }
            
            if (!foto) {
                mensajeAgregar.innerHTML = '❌ La URL de la foto es obligatoria';
                mensajeAgregar.className = 'mensaje error';
                return;
            }
            
            try {
                new URL(foto);
            } catch {
                mensajeAgregar.innerHTML = '❌ Ingresa una URL válida (ej: https://ejemplo.com/imagen.jpg)';
                mensajeAgregar.className = 'mensaje error';
                return;
            }
            
            productos.push({ nombre, precio, foto });
            mostrarProductos();
            
            document.getElementById('nombreProducto').value = '';
            document.getElementById('precioProducto').value = '';
            document.getElementById('urlFoto').value = '';
            
            mensajeAgregar.innerHTML = '✅ Producto agregado correctamente';
            mensajeAgregar.className = 'mensaje exito';
        });
    }
    
    const btnEliminar = document.getElementById('btnEliminar');
    if (btnEliminar) {
        btnEliminar.addEventListener('click', function() {
            const nombreEliminar = document.getElementById('productoEliminar')?.value.trim();
            const mensajeEliminar = document.getElementById('mensajeEliminar');
            
            if (!nombreEliminar) {
                mensajeEliminar.innerHTML = '❌ Escribe un nombre para eliminar';
                mensajeEliminar.className = 'mensaje error';
                return;
            }
            
            let indice = -1;
            for (let i = 0; i < productos.length; i++) {
                if (productos[i].nombre.toLowerCase() === nombreEliminar.toLowerCase()) {
                    indice = i;
                    break;
                }
            }
            
            if (indice !== -1) {
                productos.splice(indice, 1);
                mostrarProductos();
                document.getElementById('productoEliminar').value = '';
                mensajeEliminar.innerHTML = '✅ Producto eliminado correctamente';
                mensajeEliminar.className = 'mensaje exito';
            } else {
                mensajeEliminar.innerHTML = '❌ Producto no encontrado';
                mensajeEliminar.className = 'mensaje error';
            }
        });
    }
});
