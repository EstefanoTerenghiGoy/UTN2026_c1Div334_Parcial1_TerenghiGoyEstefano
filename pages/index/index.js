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

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem("carrito", JSON.stringify(carrito))
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    
    carrito = obtenerCarrito();

    let elementoClickeado = e.target;
    let elementoPadre = elementoClickeado.parentElement

    let nombreProducto = elementoPadre.querySelector(".nombre-producto").textContent
    let textoPrecio = elementoPadre.querySelector(".precio-producto").textContent
    let precioProducto = parseInt(textoPrecio.replace("$", ""));

    let productoExistente = carrito.find(item => item.nombre === nombreProducto)

    if (productoExistente) {
        productoExistente.cantidad++
    } else {
        carrito.push({
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: 1
        })
    }
    guardarCarrito(carrito)

    alert(`Un/Una ${nombreProducto} fue agregado/a al carrito`)
    console.log(carrito)
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    carrito = obtenerCarrito()

    if (carrito.length === 0){
        alert("No hay ningún producto guardado en el carrito")
        return
    }

    let elementoClickeado = e.target;
    let elementoPadre = elementoClickeado.parentElement;

    let nombreProducto = elementoPadre.querySelector(".nombre-producto").textContent;

    let itemEncontrado = carrito.find(item => item.nombre === nombreProducto);
    if (itemEncontrado) {
        itemEncontrado.cantidad--
            //añado la condicion si es especificamente 0, para alertar al usuario de la disminucion de un producto tanto si estaba en 2 originalmente, o en 1
            if (itemEncontrado.cantidad === 0) {
                carrito = carrito.filter(item => item.nombre !== nombreProducto);
                //elimino el item encontrado filtrando el array, diciendole que no incluya el el item que encontré basado en su nombre
            }
            alert(`Un/una: ${nombreProducto} fue eliminado del carrito`)
        } else {
            alert(`No hay más ${nombreProducto} en el carrito`)
        }
    guardarCarrito(carrito)
    console.log(carrito)
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
