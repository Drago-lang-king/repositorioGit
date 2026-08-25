let numeroActual = "";
let numeroAnterior = "";
let operador = "";

const resultado = document.getElementById("resultado");
const operacion = document.getElementById("operacion");

function agregarNumero(numero) {
  if (numeroActual === "0" && numero === "0") {
    return;
  }

  if (numeroActual === "0") {
    numeroActual = numero;
  } else {
    numeroActual += numero;
  }
  mostrar();
}

function agregarDecimal() {
  if (numeroActual.includes(".")) {
    return;
  }

  if (numeroActual === "") {
    numeroActual = "0.";
  } else {
    numeroActual += ".";
  }
  mostrar();
}

function seleccionarOperador(op) {
  if (numeroActual === "" && numeroAnterior === "") {
    return;
  }

  if (numeroActual === "" && numeroAnterior !== "") {
    operador = op;
    actualizarOperacion();
    return;
  }

  if (numeroAnterior !== "" && operador !== "") {
    calcular();
  }

  numeroAnterior = numeroActual;
  numeroActual = "";
  operador = op;

  actualizarOperacion();
}

function calcular() {
  if (numeroAnterior === "" || numeroActual === "" || operador === "") {
    return;
  }

  const anterior = parseFloat(numeroAnterior);
  const actual = parseFloat(numeroActual);

  let resultadoFinal;

  switch (operador) {
    case "+":
      resultadoFinal = anterior + actual;
      break;

    case "-":
      resultadoFinal = anterior - actual;
      break;

    case "*":
      resultadoFinal = anterior * actual;
      break;

    case "/":
      if (actual === 0) {
        resultado.textContent = "Error";
        numeroActual = "";
        numeroAnterior = "";
        operador = "";
        operacion.textContent = "";
        return;
      }

      resultadoFinal = anterior / actual;
      break;
  }
  resultadoFinal = parseFloat(resultadoFinal.toFixed(10));

  operacion.textContent = `${numeroAnterior} ${mostrarOperador(operador)} ${numeroActual} =`;

  numeroActual = resultadoFinal.toString();
  numeroAnterior = "";
  operador = "";

  resultado.textContent = numeroActual;
}

function limpiar() {
  numeroActual = "";
  numeroAnterior = "";
  operador = "";

  resultado.textContent = "0";
  operacion.textContent = "";
}
function borrar() {
  numeroActual = numeroActual.slice(0, -1);

  mostrar();
}

function porcentaje() {
  if (numeroActual === "") {
    return;
  }

  numeroActual = (parseFloat(numeroActual) / 100).toString();

  mostrar();
}

function mostrar() {
  resultado.textContent = numeroActual === "" ? "0" : numeroActual;

  actualizarOperacion();
}

function actualizarOperacion() {
  if (numeroAnterior !== "" && operador !== "") {
    operacion.textContent = `${numeroAnterior} ${mostrarOperador(operador)}`;
  }
}

function mostrarOperador(op) {
  switch (op) {
    case "*":
      return "×";

    case "/":
      return "÷";

    case "-":
      return "−";

    case "+":
      return "+";

    default:
      return op;
  }
}
document.addEventListener("keydown", function (event) {
  const tecla = event.key;
  if (!isNaN(tecla)) {
    agregarNumero(tecla);
  }

  if (tecla === ".") {
    agregarDecimal();
  }

  if (tecla === "+") {
    seleccionarOperador("+");
  }

  if (tecla === "-") {
    seleccionarOperador("-");
  }

  if (tecla === "*") {
    seleccionarOperador("*");
  }

  if (tecla === "/") {
    event.preventDefault();
    seleccionarOperador("/");
  }

  if (tecla === "Enter") {
    calcular();
  }

  if (tecla === "Backspace") {
    borrar();
  }

  if (tecla === "Escape") {
    limpiar();
  }
});
