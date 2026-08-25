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
