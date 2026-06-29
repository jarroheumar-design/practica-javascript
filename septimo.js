function mostrarSerie(){

    let n = parseInt(document.getElementById("numero").value);

    if(isNaN(n) || n <= 0){
        document.getElementById("resultado").innerHTML = "Ingrese un número válido.";
        return;
    }

    let serie = "";
    let cantidad = 1;
    let valor = 0;

    while(serie.split(", ").length - 1 < n){

        for(let i = 1; i <= cantidad; i++){

            if(serie.split(", ").length - 1 >= n){
                break;
            }

            if(serie == ""){
                serie += valor;
            }else{
                serie += ", " + valor;
            }

        }

        if(valor == 0){
            valor = 1;
        }else{
            valor = 0;
        }

        cantidad++;
    }

    document.getElementById("resultado").innerHTML = serie;
}