// 9) Escreva um algoritmo para ler o salário mensal atual de um funcionário e o percentual de reajuste.
// Calcular e escrever o valor do novo salário (reajuste de 10%)

const prompt = require("prompt-sync")();

let salarioAntigo = parseFloat(prompt("Digite o seu salário: "))
let reajuste = salarioAntigo * 10 / 100
let salarioAtual = salarioAntigo + reajuste

console.log(`O seu novo salário é R$${salarioAtual.toFixed(2)}`)