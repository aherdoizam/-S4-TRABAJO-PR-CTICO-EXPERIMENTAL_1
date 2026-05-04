const form = document.getElementById("formulario");

const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmar = document.getElementById("confirmar");

const mensaje = document.getElementById("mensaje");

// Checklist
const lengthCheck = document.getElementById("length");
const upperCheck = document.getElementById("upper");
const numberCheck = document.getElementById("number");
const symbolCheck = document.getElementById("symbol");

// Expresiones
const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validación nombre
nombre.addEventListener("input", () => {
  if (nombreRegex.test(nombre.value)) {
    setSuccess(nombre);
  } else {
    setError(nombre, "Solo letras");
  }
});

// Validación email
email.addEventListener("input", () => {
  if (emailRegex.test(email.value)) {
    setSuccess(email);
  } else {
    setError(email, "Correo inválido");
  }
});

// Validación contraseña en tiempo real
password.addEventListener("input", () => {
  const value = password.value;

  toggleCheck(value.length >= 8, lengthCheck);
  toggleCheck(/[A-Z]/.test(value), upperCheck);
  toggleCheck(/\d/.test(value), numberCheck);
  toggleCheck(/[@$!%*?&]/.test(value), symbolCheck);

  if (
    value.length >= 8 &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[@$!%*?&]/.test(value)
  ) {
    setSuccess(password);
  } else {
    setError(password, "Contraseña débil");
  }
});

// Confirmar contraseña
confirmar.addEventListener("input", () => {
  if (confirmar.value === password.value && confirmar.value !== "") {
    setSuccess(confirmar);
  } else {
    setError(confirmar, "No coincide");
  }
});

// Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    nombre.classList.contains("success") &&
    email.classList.contains("success") &&
    password.classList.contains("success") &&
    confirmar.classList.contains("success")
  ) {
    mensaje.textContent = "Registro exitoso 🚀";
    mensaje.style.color = "green";
  } else {
    mensaje.textContent = "Corrige los errores ❌";
    mensaje.style.color = "red";
  }
});

// Funciones auxiliares
function setError(input, msg) {
  input.classList.add("error-input");
  input.classList.remove("success");
  input.nextElementSibling.textContent = msg;
}

function setSuccess(input) {
  input.classList.remove("error-input");
  input.classList.add("success");
  input.nextElementSibling.textContent = "";
}

function toggleCheck(condition, element) {
  if (condition) {
    element.classList.add("valid");
  } else {
    element.classList.remove("valid");
  }
}