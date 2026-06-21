alert("Boas vindas ao jogo número secreto");
numeroSecreto = Math.floor(Math.random() * 101);
let tentativa = prompt("Tente adivinhar o número secreto! Digite um número entre 0 e 100");
while (tentativa != numeroSecreto) {
    if (tentativa < numeroSecreto) {
        alert("O número secreto é maior do que " + tentativa);
        tentativa = prompt("Tente adivinhar o número secreto! Digite um número entre 0 e 100");
    } else {
        alert("O número secreto é menor do que " + tentativa);
        tentativa = prompt("Tente adivinhar o número secreto! Digite um número entre 0 e 100");
    }
}
if (tentativa == numeroSecreto) {
    alert("Parabéns! Você acertou o número secreto!");
    alert("jogo encerrado. Presisone F5 para recomçar o jogo");
}