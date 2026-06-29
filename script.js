function somar() {

    let numero1 = Number(document.getElementById("n1").value);
    let numero2 = Number(document.getElementById("n2").value);

    let resultado = numero1 + numero2;

    document.getElementById("resultado").innerHTML = "Resultado: " + resultado;

    if (resultado > 100) {
        alert("Nossa! O resultado ficou maior que 100.");
    }

}

function limpar() {

    document.getElementById("n1").value = "";
    document.getElementById("n2").value = "";

    document.getElementById("resultado").innerHTML = "Resultado:";

}