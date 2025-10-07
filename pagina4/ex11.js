// Uma revendedora de carros usados paga a seus funcionários vendedores um salário fixo por mês,
// mais uma comissão também fixa de para cada carro vendido e mais 5% do valor das vendas por ele
// efetuadas. Escrever um algoritmo que leia o número de carros por ele vendidos, o valor total de suas
// vendas, o salário fixo e o valor que ele recebe por carro vendido. Calcule e escreva o salário final do
// vendedor

const prompt = require("prompt-sync")();

let salarioFixo = parseFloat(prompt("Digite seu salário fixo: "));
let carrosVendidos = parseInt(prompt("Digite o número de carros vendidos: "));
let valorTotalVendas = parseFloat(prompt("Digite o valor total das vendas: "));
let valorPorCarro = parseFloat(prompt("Digite o valor fixo recebido por carro vendido: "));

let comissaoPorCarro = carrosVendidos * valorPorCarro; 
let comissaoVendas = valorTotalVendas * 0.05;          
let salarioFinal = salarioFixo + comissaoPorCarro + comissaoVendas;

console.log(`O salário final é R$${salarioFinal.toFixed(2)}`);
