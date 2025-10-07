// Ler o nome de 2 times e o número de gols marcados na partida (para cada time). Escrever o nome
// do vencedor. Caso não haja vencedor deverá ser impressa a palavra EMPATE

const prompt = require("prompt-sync")();

let time1 = prompt("Nome do primeiro time: ");
let gols1 = parseInt(prompt(`Gols marcados pelo ${time1}: `));

let time2 = prompt("Nome do segundo time: ");
let gols2 = parseInt(prompt(`Gols marcados pelo ${time2}: `));

if (gols1 > gols2) {
  console.log(`O vencedor foi: ${time1}`);
} else if (gols2 > gols1) {
  console.log(`O vencedor foi: ${time2}`);
} else {
  console.log("EMPATE");
}
