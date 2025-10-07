// Ler um valor N e imprimir todos os valores inteiros entre 1 (inclusive) e N (inclusive). Considere
// que o N será sempre maior que ZERO.

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));

while (numero <= 0) {
  console.log("Por favor, não use o zero e nem números menores");
  numero = parseInt(prompt("Digite um número: "));
}

for (let variavel = 1; variavel <= numero; variavel++) {
  console.log("Valores: " + variavel);
}
