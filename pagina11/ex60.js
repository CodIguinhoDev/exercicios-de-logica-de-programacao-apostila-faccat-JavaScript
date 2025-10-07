// Ler 10 valores e escrever quantos desses valores lidos estão no intervalo [10,20] (inlcuindo os
// valores 10 e 20 no intervalo) e quantos deles estão fora deste intervalo.

const prompt = require("prompt-sync")();

let valoresLidos;
let contador = 1;

let intervaloDezVinte = 0;
let foraIntervaloDezVinte = 0;

while (contador <= 10) {
  valoresLidos = parseFloat(prompt("Insira um número: "));
  contador++;

  if (valoresLidos >= 10 && valoresLidos <= 20) {
    intervaloDezVinte++;
  } else {
    foraIntervaloDezVinte++;
  }
}

console.log(`Entre o intervalo => Numeros: ${intervaloDezVinte}`);
console.log(`Fora do intervalo => Números: ${foraIntervaloDezVinte}`);
