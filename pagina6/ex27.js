// Ler um valor e escrever se é positivo, negativo ou zero.

const prompt = require("prompt-sync")();

let valor = parseFloat(prompt("Digite um valor: "));

if (valor < 0) {
  console.log("Valor digitado é negativo");
} else if (valor === 0) {
  console.log("Valor digitado é zero");
} else {
  console.log("Valor digitado é positivo");
}
