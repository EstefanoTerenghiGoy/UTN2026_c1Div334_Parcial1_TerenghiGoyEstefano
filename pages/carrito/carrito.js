let carrito = []

//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito")
    if (carritoGuardado) {
        return JSON.parse(carritoGuardado)
    } else {
        return []
    }
    
}

//Funcion que muestra visualmente los productos almacenados del carrito
function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let valorFinal = document.getElementById("valor-final"); 
    let precioTotal = 0;

    carrito = obtenerCarrito()
    console.log(carrito)    
    
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>`; //

    carrito.forEach(item => {
        precioTotal += item.cantidad * item.precio

        tabla.innerHTML += `
            <tr class="fila-producto-carrito">
                <td class="celda-producto-carrito">${item.nombre}</td>
                <td class="celda-producto-carrito">${item.cantidad}</td>
                <td class="celda-producto-carrito">$${item.precio}</td>
            </tr>
        `
    });

    valorFinal.textContent = `El valor final a pagar es de $ ${precioTotal}`

    }



// Funcion que elimina todos los objetos del carrito en localStorage
function limpiarCarrito() 
{
    carrito = []
    
    localStorage.removeItem("carrito")

    alert("El carrito ha sido vaciado por completo")

    cargarProductosCarrito()
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});