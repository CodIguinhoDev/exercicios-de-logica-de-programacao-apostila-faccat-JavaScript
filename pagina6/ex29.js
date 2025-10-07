// Ler 3 valores (considere que não serão informados valores iguais) e escrever a soma dos 2
// maiores.

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Digite o primeiro valor: "));
let nota2 = parseFloat(prompt("Digite o segundo valor: "));
let nota3 = parseFloat(prompt("Digite o terceiro valor: "));

let soma;

if (nota1 < nota2 && nota1 < nota3) {
  soma = nota2 + nota3;
} else if (nota2 < nota1 && nota2 < nota3) {
  soma = nota1 + nota3;
} else {
  soma = nota1 + nota2;
}

console.log(`A soma dos dois maiores valores é: ${soma}`);
