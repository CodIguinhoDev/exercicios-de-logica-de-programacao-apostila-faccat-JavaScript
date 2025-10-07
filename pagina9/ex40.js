// Faça um algoritmo para ler: a descrição do produto (nome), a quantidade adquirida e o preço
// unitário. Calcular e escrever o total (total = quantidade adquirida * preço unitário), o desconto e o total
// a pagar (total a pagar = total - desconto), sabendo-se que:
// - Se quantidade <= 5 o desconto será de 2%
// - Se quantidade > 5 e quantidade <=10 o desconto será de 3%
// - Se quantidade > 10 o desconto será de 5%

const prompt = require("prompt-sync")();

let nomeProduto = String(prompt("Digite o nome do produto: "));
let quantidadeAdquirida = parseInt(prompt("Digite a quantidade adquirida: "));
let preco = parseFloat(prompt("Preço: "));

let total = quantidadeAdquirida * preco;
let desconto;

if (quantidadeAdquirida <= 5) {
  desconto = (total * 2) / 100;
} else if (quantidadeAdquirida > 5 && quantidadeAdquirida <= 10) {
  desconto = (total * 3) / 100;
} else {
  desconto = (total * 5) / 100;
}

let totalPagar = total - desconto;

console.log(`Total a pagar => R$${totalPagar.toFixed(2)}`);
