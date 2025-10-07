// Ler 3 valores (considere que não serão informados valores iguais) e escrevê-los em ordem
// crescente.

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite o primeiro valor: "));
let nota2 = parseFloat(prompt("Digite o segundo valor: "));
let nota3 = parseFloat(prompt("Digite o terceiro valor: "));

let menor, meio, maior;

if (nota1 < nota2 && nota1 < nota3) {
  menor = nota1;
  if (nota2 < nota3) {
    meio = nota2;
    maior = nota3;
  } else {
    meio = nota3;
    maior = nota2;
  }
} else if (nota2 < nota1 && nota2 < nota3) {
  menor = nota2;
  if (nota1 < nota3) {
    meio = nota1;
    maior = nota3;
  } else {
    meio = nota3;
    maior = nota1;
  }
} else {
  menor = nota3;
  if (nota1 < nota2) {
    meio = nota1;
    maior = nota2;
  } else {
    meio = nota2;
    maior = nota1;
  }
}

console.log(`Ordem crescente: ${menor}, ${meio}, ${maior}`);
