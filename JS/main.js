//autos disponibles
const autos = [
  { nombre: "Hatchback", precioPorDia: 5000 },
  { nombre: "Coupé", precioPorDia: 7500 },
  { nombre: "Sedán", precioPorDia: 10000 },
  { nombre: "SUV", precioPorDia: 12500 },
  { nombre: "Pick-Up", precioPorDia: 15000 },
];

//elementos del DOM
const form = document.getElementById("formAlquiler");
const selectAuto = document.getElementById("auto");
const inputDias = document.getElementById("dias");
const historialElement = document.getElementById("historial");
const resumenDiv = document.getElementById("resumen");
const detalleResumen = document.getElementById("detalle-resumen");
const confirmarBtn = document.getElementById("confirmar");
const mensaje = document.getElementById("mensaje");
const limpiarBtn = document.getElementById("limpiar-historial");

let alquilerPendiente = null;

// cargar autos en el select
autos.forEach((auto, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = `${auto.nombre} ($${auto.precioPorDia}/día)`;
  selectAuto.appendChild(option);
});

//calcular precio y resumen
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const autoSeleccionado = autos[selectAuto.value];
  const dias = parseInt(inputDias.value);

  if (isNaN(dias) || dias < 1 || dias > 21) {
    alerta.textContent = "Ingresa un número válido de días (1 a 21).";
    return;
  }

  const total = autoSeleccionado.precioPorDia * dias;

  alquilerPendiente = { auto: autoSeleccionado.nombre, dias, total };

  //resumen alquiler
  detalleResumen.textContent = `${alquilerPendiente.auto} por ${alquilerPendiente.dias} días - Total: $${alquilerPendiente.total}`;
  resumenDiv.style.display = "block";
  alerta.textContent = "";
});

//confirmar reserva
confirmarBtn.addEventListener("click", () => {
  if (alquilerPendiente) {
    guardarEnHistorial(alquilerPendiente);
    resumenDiv.style.display = "none";
    mensaje.textContent = "Reserva confirmada con éxito.";
    alquilerPendiente = null;
    form.reset();
  }
});

// cargar historial desde localStorage
function cargarHistorial() {
  historialElement.innerHTML = "";
  const historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.auto} - ${item.dias} días - $${item.total}`;
    historialElement.appendChild(li);
  });
}

//guardar en historial
function guardarEnHistorial(alquiler) {
  const historial = JSON.parse(localStorage.getItem("historial")) || [];
  historial.push(alquiler);
  localStorage.setItem("historial", JSON.stringify(historial));
  cargarHistorial();
}

// limpiar historial
limpiarBtn.addEventListener("click", () => {
  localStorage.removeItem("historial");
  cargarHistorial();
  mensaje.textContent = "Historial borrado correctamente.";
});

//inicializar historial al cargar
cargarHistorial();
