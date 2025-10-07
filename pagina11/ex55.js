// 55) Escreva um algoritmo que calcule e imprima a tabuada do 8 (1 a 10).

const prompt = require("prompt-sync")();

let numero = 8;

console.log("TABUADA DO NÚMERO 8");

for (let tabuada = 0; tabuada <= 10; tabuada++) {
  console.log(`${numero} x ${tabuada} = ${numero * tabuada}`);
}
