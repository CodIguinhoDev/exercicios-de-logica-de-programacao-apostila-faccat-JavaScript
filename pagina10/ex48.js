// Escreva um algoritmo para ler as notas da 1a. e 2a. avaliações de um aluno, calcule e imprima a
// média (simples) desse aluno. Só devem ser aceitos valores válidos durante a leitura (0 a 10) para cada
// nota

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite a primeira nota: "));
let nota2 = parseFloat(prompt("Digite a segunda nota: "));

while (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
  console.log("Por favor, insira valores válidos!");
  nota1 = parseFloat(prompt("Digite a primeira nota: "));
  nota2 = parseFloat(prompt("Digite a segunda nota: "));
}
let soma = nota1 + nota2;
let media = soma / 2;
console.log(`Sua média é ${media}`);
