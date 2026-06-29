function contarVocales(){

    let frase = document.getElementById("frase").value.toLowerCase();

    if(frase.trim() == ""){
        document.getElementById("resultado").innerHTML =
        "Escriba una frase.";
        return;
    }

    let a = 0;
    let e = 0;
    let i = 0;
    let o = 0;
    let u = 0;

    for(let x = 0; x < frase.length; x++){

        if(frase[x] == "a"){
            a++;
        }
        else if(frase[x] == "e"){
            e++;
        }
        else if(frase[x] == "i"){
            i++;
        }
        else if(frase[x] == "o"){
            o++;
        }
        else if(frase[x] == "u"){
            u++;
        }

    }

    let total = a + e + i + o + u;

    document.getElementById("resultado").innerHTML =
    "<b>Total de vocales: " + total + "</b><br><br>" +
    "A = " + a + "<br>" +
    "E = " + e + "<br>" +
    "I = " + i + "<br>" +
    "O = " + o + "<br>" +
    "U = " + u;
}