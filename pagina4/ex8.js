// 8) Escreva um algoritmo para ler o número total de eleitores de um município, o número de votos
// brancos, nulos e válidos. Calcular e escrever o percentual que cada um representa em relação ao total
// de eleitores

const prompt = require("prompt-sync")();

let eleitores = parseInt(prompt("Digite quantos eleitores votaram: "))
let votosBrancos = parseInt(prompt("Votos brancos: "))
let votosNulos = parseInt(prompt("Votos nulos: "))
let votosValidos = parseInt(prompt("Votos válidos: "))

let percentualVotosBrancos = (votosBrancos / eleitores) * 100
let percentualVotosNulos = (votosNulos / eleitores) * 100
let percentualVotosValidos = (votosValidos / eleitores) * 100

console.log (`Total de eleitores: ${eleitores}\n Votaram em branco: ${percentualVotosBrancos.toFixed(0)}%\n Votaram nulo: ${percentualVotosNulos.toFixed(0)}%\n Votos válidos: ${percentualVotosValidos}%`)