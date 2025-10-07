// Faça um algoritmo que leia três notas de um aluno, calcule e escreva a média final deste aluno.
// Considerar que a média é ponderada e que o peso das notas é 2, 3 e 5. Fórmula para o cálculo da média
// final é:
// n1 * 2 + n2 * 3 + n3 * 5 / 10

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite a primeira nota: "))
let nota2 = parseFloat(prompt("Digite a segunda nota: "))
let nota3 = parseFloat(prompt("Digite a terceira nota: "))

let mediaPonderada = nota1 * 2 + nota2 * 3 + nota3 * 5
let mediaFinal = mediaPonderada / 10

console.log(`A sua média é ${mediaFinal}`)