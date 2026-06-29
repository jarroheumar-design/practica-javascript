let sumaPares = 0;
let sumaImpares = 0;

function agregarNumero(){

    let numero = parseInt(document.getElementById("numero").value);

    if(isNaN(numero)){
        document.getElementById("resultado").innerHTML =
        "Ingrese un número válido.";
        return;
    }

    if(numero == 0){

        document.getElementById("resultado").innerHTML =
        "Suma de pares: " + sumaPares +
        "<br><br>Suma de impares: " + sumaImpares;

        return;
    }

    if(numero % 2 == 0){
        sumaPares += numero;
    }else{
        sumaImpares += numero;
    }

    document.getElementById("numero").value = "";
    document.getElementById("numero").focus();

}