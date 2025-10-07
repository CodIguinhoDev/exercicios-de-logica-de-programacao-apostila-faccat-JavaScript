// Modifique o exercício anterior para aceitar somente valores maiores que 0 para N. Caso o valor
// informado (para N) não seja maior que 0, deverá ser lido um novo valor para N

const prompt = require("prompt-sync")();

let valor1 = parseFloat(prompt("Digite um número maior que zero: "));

while (valor1 <= 0) {
  console.log("Te falei para usar números maiores que zero...");
  valor1 = parseFloat(
    prompt("Tente de novo! Digite um número maior que zero: ")
  );
}

for (let numero = 1; numero <= valor1; numero++) {
  console.log("Numero: " + numero);
}
