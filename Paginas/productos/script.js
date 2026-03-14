const PRECIO_EMPANADA = 1.00; 
const PRECIO_TEQUENO = 2.00;
const PRECIO_CAFE = 2.00;
const PRECIO_COCACOLA = 2.00;
const PRECIO_HAMBURGUESA = 2.00;

let cuentaEmpanadas = 0;
let cuentaTequenos = 0;
let cuentaCafes = 0;
let cuentaCC = 0;
let cuentaHamburguesa = 0;


  
const txtEmpanadas = document.getElementById('contador-empanadas');
const btnMasEmpanadas = document.getElementById('aumentar-empanadas');
const btnMenosEmpanadas = document.getElementById('disminuir-empanadas');

  
const txtTequenos = document.getElementById('contador-tequenos');
const btnMasTequenos = document.getElementById('aumentar-tequenos');
const btnMenosTequenos = document.getElementById('disminuir-tequenos');

  
const txtCafe = document.getElementById('contador-cafes');
const btnMasCafes = document.getElementById('aumentar-cafes');
const btnMenosCafes = document.getElementById('disminuir-cafes');

  
const txtCC = document.getElementById('contador-CC');
const btnMasCC = document.getElementById('aumentar-CC');
const btnMenosCC = document.getElementById('disminuir-CC');

  
const txtHamburguesa = document.getElementById('contador-hamburguesa');
const btnMasHamburguesa = document.getElementById('aumentar-hamburguesa');
const btnMenosHamburguesa = document.getElementById('disminuir-hamburguesa');

  
const resumenEmpanadas = document.getElementById('resumen-empanadas');
const resumenTequenos = document.getElementById('resumen-tequenos');
const resumenCafes = document.getElementById('resumen-cafes');
const resumenCC = document.getElementById('resumen-CC');
const resumenHamburguesa = document.getElementById('resumen-hamburguesa');

const displaySubtotal = document.getElementById('pago-subtotal');
const txtTotalProductos = document.getElementById('total-productos');

    function actualizarCarrito() {
      
    let totalDinero = (cuentaEmpanadas * PRECIO_EMPANADA) + 
                    (cuentaTequenos * PRECIO_TEQUENO) + 
                    (cuentaCafes * PRECIO_CAFE) + 
                    (cuentaCC * PRECIO_COCACOLA) + 
                    (cuentaHamburguesa * PRECIO_HAMBURGUESA);

    const cantidadTotal = cuentaEmpanadas + cuentaTequenos + cuentaCafes + cuentaCC + cuentaHamburguesa;

    if (displaySubtotal) displaySubtotal.textContent = totalDinero.toFixed(2);
    if (txtTotalProductos) txtTotalProductos.textContent = cantidadTotal;

      
    if (resumenEmpanadas) resumenEmpanadas.textContent = cuentaEmpanadas;
    if (resumenTequenos) resumenTequenos.textContent = cuentaTequenos;
    if (resumenCafes) resumenCafes.textContent = cuentaCafes;
    if (resumenCC) resumenCC.textContent = cuentaCC;
    if (resumenHamburguesa) resumenHamburguesa.textContent = cuentaHamburguesa;
}


  
if (btnMasEmpanadas) {
    btnMasEmpanadas.addEventListener('click', () => {
        cuentaEmpanadas++;
        txtEmpanadas.textContent = cuentaEmpanadas;
        actualizarCarrito();
    });
}

if (btnMenosEmpanadas) {
    btnMenosEmpanadas.addEventListener('click', () => {
        if (cuentaEmpanadas > 0) {
            cuentaEmpanadas--;
            txtEmpanadas.textContent = cuentaEmpanadas;
            actualizarCarrito();
        }
    });
}

  
if (btnMasTequenos) {
    btnMasTequenos.addEventListener('click', () => {
        cuentaTequenos++;
        txtTequenos.textContent = cuentaTequenos;
        actualizarCarrito();
    });
}

if (btnMenosTequenos) {
    btnMenosTequenos.addEventListener('click', () => {
        if (cuentaTequenos > 0) {
            cuentaTequenos--;
            txtTequenos.textContent = cuentaTequenos;
            actualizarCarrito();
        }
    });
}

  
if (btnMasCafes) {
    btnMasCafes.addEventListener('click', () => {
        cuentaCafes++;
        txtCafe.textContent = cuentaCafes;
        actualizarCarrito();
    });
}

if (btnMenosCafes) {
    btnMenosCafes.addEventListener('click', () => {
        if (cuentaCafes > 0) {
            cuentaCafes--;
            txtCafe.textContent = cuentaCafes;
            actualizarCarrito();
        }
    });
}

  
if (btnMasCC) {
    btnMasCC.addEventListener('click', () => {
        cuentaCC++;
        txtCC.textContent = cuentaCC;
        actualizarCarrito();
    });
}

if (btnMenosCC) {
    btnMenosCC.addEventListener('click', () => {
        if (cuentaCC > 0) {
            cuentaCC--;
            txtCC.textContent = cuentaCC;
            actualizarCarrito();
        }
    });
}

  
if (btnMasHamburguesa) {
    btnMasHamburguesa.addEventListener('click', () => {
        cuentaHamburguesa++;
        txtHamburguesa.textContent = cuentaHamburguesa;
        actualizarCarrito();
    });
}

if (btnMenosHamburguesa) {
    btnMenosHamburguesa.addEventListener('click', () => {
        if (cuentaHamburguesa > 0) {
            cuentaHamburguesa--;
            txtHamburguesa.textContent = cuentaHamburguesa;
            actualizarCarrito();
        }
    });
}


const btnPagar = document.getElementById('pagar-carrito');
const listaHistorial = document.getElementById('lista-historial');

if (btnPagar) {
    btnPagar.addEventListener('click', () => {
          
        if (cuentaEmpanadas === 0 && cuentaTequenos === 0 && cuentaCafes === 0 && cuentaCC === 0 && cuentaHamburguesa === 0) {
            alert("El carrito está vacío.");
            return;
        }

          
        const totalFinal = (cuentaEmpanadas * PRECIO_EMPANADA) + (cuentaTequenos * PRECIO_TEQUENO) + 
                           (cuentaCafes * PRECIO_CAFE) + (cuentaCC * PRECIO_COCACOLA) + 
                           (cuentaHamburguesa * PRECIO_HAMBURGUESA);

          
        listaHistorial.innerHTML += "<li> Pedido: " + cuentaHamburguesa + " Hamburguesas, " + cuentaEmpanadas + " Empanadas, " + cuentaTequenos + " Tequeños, " + cuentaCafes + " Cafés y " + cuentaCC + " Refrescos. Total: $" + totalFinal.toFixed(2) + "</li>";

          
        cuentaEmpanadas = 0; cuentaTequenos = 0; cuentaCafes = 0; cuentaCC = 0; cuentaHamburguesa = 0;

          
        txtEmpanadas.textContent = 0;
        txtTequenos.textContent = 0;
        txtCafe.textContent = 0;
        txtCC.textContent = 0;
        txtHamburguesa.textContent = 0;
        
        actualizarCarrito();
        alert("¡Pagado con éxito!");
    });
}
