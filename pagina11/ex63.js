// Escreva um algoritmo para ler 10 números e ao final da leitura escrever a soma total dos 10
// números lidos.

const prompt = require("prompt-sync")();

let valoresLidos;
let contador = 1;
let soma = 0;

while (contador <= 5) {
  valoresLidos = parseFloat(prompt("Insira um número: "));
  contador++;
  soma = soma + valoresLidos;
}

console.log("A soma dos números é " + soma);
