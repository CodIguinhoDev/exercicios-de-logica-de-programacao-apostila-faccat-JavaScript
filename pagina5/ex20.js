// 20) Ler dois valores (considere que não serão lidos valores iguais) e escrevê-los em ordem crescente.

const prompt = require("prompt-sync")();

let valor1 = parseInt(prompt("Valor um: "));
let valor2 = parseInt(prompt("Valor dois: "));

if (valor1 > valor2) {
  console.log(`${valor2}...${valor1}`);
} else {
  console.log(`${valor1}...${valor2}`);
}
