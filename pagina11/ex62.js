// Ler o número de alunos existentes em uma turma e, após isto, ler as notas destes alunos, calcular e
// escrever a média aritmética dessas notas lidas.

const prompt = require("prompt-sync")();

let qtdAlunos = parseInt(prompt("Digite o número de alunos da turma: "));

while (qtdAlunos <= 0) {
  console.log("Por favor, digite um número válido de alunos!");
  qtdAlunos = parseInt(prompt("Digite o número de alunos da turma: "));
}

let soma = 0;

for (let i = 1; i <= qtdAlunos; i++) {
  let nota = parseFloat(prompt(`Digite a nota do aluno ${i}: `));

  while (nota < 0 || nota > 10) {
    console.log("Nota inválida! Digite um valor entre 0 e 10.");
    nota = parseFloat(prompt(`Digite novamente a nota do aluno ${i}: `));
  }

  soma += nota;
}

let media = soma / qtdAlunos;

console.log(`A média aritmética da turma é ${media.toFixed(2)}`);
