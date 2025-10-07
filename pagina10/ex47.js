// Escreva um algoritmo para ler 2 valores e se o segundo valor informado for ZERO, deve ser lido
// um novo valor, ou seja, para o segundo valor não pode ser aceito o valor zero e imprimir o resultado
// da divisão do primeiro valor lido pelo segundo valor lido. (utilizar a estrutura enquanto).

// Acrescentar uma mensagem de 'VALOR INVÁLIDO' no exercício [45] caso o segundo valor
// informado seja ZERO.

const prompt = require("prompt-sync")();

let valor1 = parseFloat(prompt("Digite o primeiro valor: "));
let valor2 = parseFloat(prompt("Digite o segundo valor: "));

while (valor2 === 0) {
  console.log("Não digite ZERO, é inválido!");
  valor2 = parseFloat(prompt("Digite o segundo valor: "));
}
let divisão = valor1 / valor2;
console.log(`O valor da divisão é ${divisão}`);
