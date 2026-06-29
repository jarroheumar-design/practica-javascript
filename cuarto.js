function calcularFactorial(){

    let numero = parseInt(document.getElementById("numero").value);

    if(isNaN(numero) || numero < 0){
        document.getElementById("resultado").innerHTML = "Ingrese un número válido.";
        return;
    }

    let factorial = 1;

    for(let i = 1; i <= numero; i++){
        factorial *= i;
    }

    document.getElementById("resultado").innerHTML =
        "El factorial de <b>" + numero + "</b> es:<br><br><b>" + factorial + "</b>";

}