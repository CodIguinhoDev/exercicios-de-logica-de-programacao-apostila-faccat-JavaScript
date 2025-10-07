// Ler 3 valores (considere que não serão informados valores iguais) e escrever o maior deles.

const prompt = require("prompt-sync")();

let valor1 = parseFloat(prompt("Primeiro valor: "));
let valor2 = parseFloat(prompt("Segundo valor: "));
let valor3 = parseFloat(prompt("Terceiro valor: "));

if (valor1 > valor2 && valor1 > valor3) {
  console.log(`${valor1} é o maior valor`);
} else if (valor2 > valor1 && valor2 > valor3) {
  console.log(`${valor2} é o maior valor`);
} else {
  console.log(`${valor3} é o maior valor`);
}
