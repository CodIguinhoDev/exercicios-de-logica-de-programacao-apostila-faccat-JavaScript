// Escreva um algoritmo para ler 2 valores e se o segundo valor informado for ZERO, deve ser lido
// um novo valor, ou seja, para o segundo valor não pode ser aceito o valor zero e imprimir o resultado
// da divisão do primeiro valor lido pelo segundo valor lido. (utilizar a estrutura REPITA)

// Acrescentar uma mensagem de 'VALOR INVÁLIDO' no exercício [44] caso o segundo valor
// informado seja ZERO

const prompt = require("prompt-sync")();

let valor1 = parseFloat(prompt("Digite um valor: "));
let valor2;

do {
  valor2 = parseFloat(prompt("Digite o segundo valor: "));

  if (valor2 === 0) {
    console.log("Você digitou zero, esse valor é inválido!");
  }
} while (valor2 === 0);

let divisão = valor1 / valor2;
console.log(`O valor da divião é ${divisão}`);
