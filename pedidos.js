let productoSeleccionado = "";

/* ======================
   FORMULARIO DE COMPRA
   ====================== */
function abrirFormulario(producto) {
  productoSeleccionado = producto;

  const modal = document.getElementById("modal");
  const inputProducto = document.getElementById("producto");

  if (modal && inputProducto) {
    inputProducto.value = producto;
    modal.style.display = "flex";
  }
}

function cerrarFormulario() {
  const modal = document.getElementById("modal");
  if (modal) modal.style.display = "none";
}

function enviarWhatsApp() {
  const nombre = document.getElementById("nombre")?.value;
  const cantidad = document.getElementById("cantidad")?.value;

  if (!nombre || !cantidad) {
    alert("Completa todos los campos");
    return;
  }

  const mensaje = `Hola, quiero hacer un pedido:
Producto: ${productoSeleccionado}
Nombre: ${nombre}
Cantidad: ${cantidad}`;

  const telefono = "573228951933";
  window.open(
    `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
    "_blank"
  );
}

function enviarCorreo() {
  const nombre = document.getElementById("nombre")?.value;
  const cantidad = document.getElementById("cantidad")?.value;

  if (!nombre || !cantidad) {
    alert("Completa todos los campos");
    return;
  }

  const correo = "jhoandavidmorales14@gmail.com";
  const asunto = "Nuevo pedido shampoo";
  const cuerpo = `Producto: ${productoSeleccionado}
Nombre: ${nombre}
Cantidad: ${cantidad}`;

  window.location.href = `mailto:${correo}?subject=${encodeURIComponent(
    asunto
  )}&body=${encodeURIComponent(cuerpo)}`;
}

/* ======================
   BUSCADOR DE PRODUCTOS
   ====================== */
function buscarProducto() {
  const input = document.getElementById("buscador");
  if (!input) return;

  const texto = input.value.toLowerCase();
  const productos = document.querySelectorAll(".product-card");

  productos.forEach(producto => {
    const nombre = producto.dataset.name?.toLowerCase() || "";

    if (nombre.includes(texto)) {
      producto.style.display = "block";
      producto.style.border = "1px solid #e3efe7";
    } else {
      producto.style.display = "none";
    }
  });
}

/* ======================
   EVENTOS AL CARGAR
   ====================== */
document.addEventListener("DOMContentLoaded", () => {

  /* Buscar con ENTER */
  const buscador = document.getElementById("buscador");
  if (buscador) {
    buscador.addEventListener("keyup", e => {
      if (e.key === "Enter") buscarProducto();
    });
  }

  /* Pausa del mensaje superior */
  const mensajeTop = document.getElementById("mensaje-top");
  if (mensajeTop) {
    setInterval(() => {
      mensajeTop.classList.add("pausado");

      setTimeout(() => {
        mensajeTop.classList.remove("pausado");
      }, 5000);
    }, 30000);
  }

  /* Filtro por select */
  const select = document.getElementById("filtroProductos");
  if (select) {
    const productos = document.querySelectorAll(".product-card");

    select.addEventListener("change", () => {
      const valor = select.value.toLowerCase();

      productos.forEach(producto => {
        const nombre = producto.dataset.name?.toLowerCase() || "";

        if (valor === "todos" || nombre === valor) {
          producto.style.display = "block";
          producto.style.border = "1px solid #e3efe7";
        } else {
          producto.style.display = "none";
        }
      });
    });
  }

  /* Asegurar que el modal NO aparezca al cargar */
  const modal = document.getElementById("modal");
  if (modal) modal.style.display = "none";
});
