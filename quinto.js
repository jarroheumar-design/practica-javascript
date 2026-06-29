let numeroSecreto = Math.floor(Math.random() * 10) + 1;

function adivinar(){

    let numero = parseInt(document.getElementById("numero").value);

    if(isNaN(numero) || numero < 1 || numero > 10){
        document.getElementById("resultado").innerHTML = "Ingresa un número del 1 al 10.";
        return;
    }

    if(numero === numeroSecreto){
        document.getElementById("resultado").innerHTML =
        " ¡Felicidades! Adivinaste el número.";

        numeroSecreto = Math.floor(Math.random() * 10) + 1;

    }else if(numero < numeroSecreto){

        document.getElementById("resultado").innerHTML =
        "El número secreto ;es mayor.";

    }else{

        document.getElementById("resultado").innerHTML =
        "El número secreto; es menor.";

    }

}