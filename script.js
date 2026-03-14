document.getElementById('btnIngresar').addEventListener('click', function() {

const userIngresado = document.getElementById('usuarioInput').value;
    const passIngresada = document.getElementById('passwordInput').value;


    const usuariosValidos = [
        { nombre: "ClienteUCV", clave: "Central_123" , rol: "cliente"},  // Para la clientela
        { nombre: "caja_01", clave: "Cajero#123" ,   rol: "caja"  }, // Para el Personal de Caja
        { nombre: "adminRoot", clave: "cafetinAdmin" , rol: "admin" },// Personal de Administración
        
    ]
    const usuarioEncontrado = usuariosValidos.find(u => 
        u.nombre === userIngresado && u.clave === passIngresada
    );
    if (usuarioEncontrado) {
        alert("Datos Validos.");
         if (usuarioEncontrado.rol === "cliente") {
            window.location.href = "Paginas/productos/productos.html";
        } else if (usuarioEncontrado.rol === "caja") {
            window.location.href = "Paginas/caja/caja.html";
        } else if (usuarioEncontrado.rol === "admin") {
            window.location.href = "Paginas/admin/admin.html";
        }
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
    }); 
