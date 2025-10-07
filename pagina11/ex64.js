// Escreva um algoritmo para ler 10 números. Todos os números lidos com valor inferior a 40 devem
// ser somados. Escreva o valor final da soma efetuada

const prompt = require("prompt-sync")();

let soma = 0;

for (let numero = 1; numero <= 10; numero++) {
  let valor = parseFloat(prompt(`Digite o ${numero}º valor: `));

  if (valor < 40) {
    soma += valor;
  }
}

console.log(`A soma dos números menores que 40 é: ${soma}`);
