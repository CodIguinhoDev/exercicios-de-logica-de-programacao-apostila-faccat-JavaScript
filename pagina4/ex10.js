// O custo de um carro novo ao consumidor é a soma do custo de fábrica com a porcentagem do
// distribuidor e dos impostos (aplicados ao custo de fábrica). Supondo que o percentual do distribuidor
// seja de 28% e os impostos de 45%, escrever um algoritmo para ler o custo de fábrica de um carro,
// calcular e escrever o custo final ao consumidor

const prompt = require("prompt-sync")();

let custoFabrica = parseFloat(prompt("Qual o valor de fábrica: "))
let porcentagemDistribuidor = 0.28
let impostos = 0.45
let valorCarro = custoFabrica + (custoFabrica * porcentagemDistribuidor) + (custoFabrica * impostos);

console.log(`O carro custará R$${valorCarro.toFixed(3)}`)