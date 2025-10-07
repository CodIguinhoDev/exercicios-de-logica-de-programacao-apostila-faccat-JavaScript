// Ler 3 valores (A, B e C) representando as medidas dos lados de um triângulo e escrever se formam
// ou não um triângulo. OBS: para formar um triângulo, o valor de cada lado deve ser menor que a soma
// dos outros 2 lados

const prompt = require("prompt-sync")();

let ladoA = parseFloat(prompt("Lado A: "));
let ladoB = parseFloat(prompt("Lado B: "));
let ladoC = parseFloat(prompt("Lado C: "));

if (ladoA < ladoB + ladoC && ladoB < ladoA + ladoC && ladoC < ladoA + ladoB) {
  console.log("Os valores formam um triângulo");
} else {
  console.log("Os valores NÃO formam um triângulo");
}
