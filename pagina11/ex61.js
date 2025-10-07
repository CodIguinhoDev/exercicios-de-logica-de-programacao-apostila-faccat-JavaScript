// Ler 10 valores, calcular e escrever a média aritmética desses valores lidos.

const prompt = require("prompt-sync")();

let valoresLidos;
let contador = 1;
let soma = 0;

while (contador <= 10) {
  valoresLidos = parseFloat(prompt("Insira um número: "));
  contador++;
  soma = soma + valoresLidos;
}

let media = soma / 10;

console.log(media);
