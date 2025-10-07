// Ler dois valores (considere que não serão lidos valores iguais) e escrever o maior deles

const prompt = require("prompt-sync")();

let valor1 = parseInt(prompt("Valor um: "));
let valor2 = parseInt(prompt("Valor dois: "));

if (valor1 < valor2) {
  console.log(`${valor2} é maior que ${valor1}`);
} else {
  console.log(`${valor1} é maior que ${valor2}`);
}
