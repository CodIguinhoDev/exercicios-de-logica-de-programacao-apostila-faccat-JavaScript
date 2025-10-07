// Ler um valor inteiro (aceitar somente valores entre 1 e 10) e escrever a tabuada de 1 a 10 do valor
// lido.

const prompt = require("prompt-sync")();

let numero = parseInt(prompt("Digite um número: "));

console.log("TABUADA");

for (let tabuada = 0; tabuada <= 10; tabuada++) {
  console.log(`${numero} x ${tabuada} = ${numero * tabuada}`);
}
