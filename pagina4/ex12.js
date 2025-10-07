// 12) Escreva um algoritmo para ler uma temperatura em graus Fahrenheit, calcular e escrever o valor
// correspondente em graus Celsius (baseado na fórmula abaixo):
// °C = (5/9) x (ºF - 32
// Observação: Para testar se a sua resposta está correta saiba que 100oC = 212F

const prompt = require("prompt-sync")();

let fahrenheit = parseInt(prompt("Digite o fahrenheit: "))
let celsius = (5 / 9) * (fahrenheit - 32)

console.log(`O valor de Fahrenheit em Celsius é ${celsius}º`)