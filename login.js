// Ocultar mensaje al cargar
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("successMessage").style.display = "none";
});

// CREAR USUARIO
function crearUsuario() {
  const user = document.getElementById("registerUser").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const success = document.getElementById("successMessage");

  // Validación
  if (!user || !email || !password) {
    alert("Por favor completa todos los campos");
    return;
  }

  // Guardar usuario
  const nuevoUsuario = {
    user,
    email,
    password
  };

  localStorage.setItem("usuario", JSON.stringify(nuevoUsuario));

  // Mostrar mensaje SOLO al crear usuario
  success.style.display = "block";

  // Limpiar campos
  document.getElementById("registerUser").value = "";
  document.getElementById("registerEmail").value = "";
  document.getElementById("registerPassword").value = "";
}

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  const usuarioGuardado = JSON.parse(localStorage.getItem("usuario"));

  if (!usuarioGuardado) {
    error.textContent = "Este usuario no existe ❌";
    return;
  }

  if (
    email === usuarioGuardado.email &&
    password === usuarioGuardado.password
  ) {
    window.location.href = "index.html";
  } else {
    error.textContent = "Correo o contraseña incorrectos ❌";
  }
});
