function fibonacci(){

    let n = parseInt(document.getElementById("numero").value);

    if(isNaN(n) || n<=0){
        document.getElementById("resultado").innerHTML="Ingrese un número válido.";
        return;
    }

    let a=0;
    let b=1;
    let serie="";

    for(let i=0;i<n;i++){

        serie += a;

        if(i<n-1){
            serie += ", ";
        }

        let siguiente=a+b;
        a=b;
        b=siguiente;
    }

    document.getElementById("resultado").innerHTML=serie;
}