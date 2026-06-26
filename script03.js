function verificarDoadores() {
    let podemDoar = 0;
    let naoPodemDoar = 0;
    let mensagem = "";

    for (let i = 1; i <= 12; i++) {
        let idade = parseInt(prompt("Digite a idade da pessoa " + i + ":"));
        let peso = parseFloat(prompt("Digite o peso da pessoa " + i + ":"));

        if (idade >= 18 && idade <= 60 && peso > 50) {
            mensagem += "Pessoa " + i + ": Poderá doar sangue.<br>";
            podemDoar++;
        } else {
            mensagem += "Pessoa " + i + ": Não poderá doar sangue.<br>";
            naoPodemDoar++;
        }
    }

    mensagem += "<br><strong>Total que podem doar: " + podemDoar + "</strong><br>";
    mensagem += "<strong>Total que não podem doar: " + naoPodemDoar + "</strong>";

    document.getElementById("resultado").innerHTML = mensagem;
}