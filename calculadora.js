let numeroActual = "";
let numeroAnterior = "";
let operador = "";

const resultado = document.getElementById("resultado");
const operacion = document.getElementById("operacion");

function agregarNumero(numero){
    if (numeroActual === '0' && numero === "0"){
        return;
    }

    if (numeroActual === "0"){
        numeroActual = numero;

    }else{
        numeroActual += numero;
    }
    mostrar()
}

function agregarDecimal(){
    if (numeroActual.includes(".")){
        return;
    }

    if (numeroActual === ""){
        numeroActual = "0.";

    }else{
        numeroActual += ".";

    }
    mostrar()
}