// 7) Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e dias e escreva a idade
// dessa pessoa expressa apenas em dias. Considerar ano com 365 dias e mês com 30 dias

const prompt = require("prompt-sync")();


let anoNascimento = parseInt(prompt("Digite o ano do seu nascimento: "))
let mes = parseInt(prompt("Digite o seu mês de nascimento: "))
let dia = parseInt(prompt("Digite o dia em que você nasceu: "))

let idadeAtual = 2025 - anoNascimento
let totalDias = idadeAtual * 365 + mes * 30 + dia

console.log(`Você tem ${totalDias} dias de vida no planeta Terra`)





