function verificarPrimo(){

    let numero = parseInt(document.getElementById("numero").value);

    if(isNaN(numero) || numero < 1){
        document.getElementById("resultado").innerHTML = "Ingrese un número válido.";
        return;
    }

    let primo = true;

    if(numero == 1){
        primo = false;
    }else{

        for(let i = 2; i < numero; i++){

            if(numero % i == 0){
                primo = false;
                break;
            }

        }

    }

    if(primo){
        document.getElementById("resultado").innerHTML = numero + " es un número primo ✅";
    }else{
        document.getElementById("resultado").innerHTML = numero + " no es un número primo ❌";
    }

}