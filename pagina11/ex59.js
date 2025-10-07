// Ler 10 valores e escrever quantos desses valores lidos são NEGATIVOS.

const prompt = require("prompt-sync")();

let valoresLidos;
let contagem = 1;
let numerosNegativos = 0;

while (contagem <= 10) {
  valoresLidos = parseFloat(prompt("Digite um número: "));
  contagem++;
  if (valoresLidos < 0) {
    numerosNegativos++;
  }
}
console.log(`Dos números inseridos, ${numerosNegativos} são negativos`);
