// Ler dois valores e imprimir uma das três mensagens a seguir:
// ‘Números iguais’, caso os números sejam iguais
// ‘Primeiro é maior’, caso o primeiro seja maior que o segundo;
// ‘Segundo maior’, caso o segundo seja maior que o primeiro.

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite o primeiro número: "));
let nota2 = parseFloat(prompt("Digite o segundo número: "));

if (nota1 === nota2) {
  console.log("Números iguais");
} else if (nota1 > nota2) {
  console.log("Primeiro é maior");
} else {
  console.log("Segundo maior");
}
