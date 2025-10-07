// Faça um algoritmo para ler as 3 notas obtidas por um aluno nas 3 verificações e a média dos
// exercícios que fazem parte da avaliação. Calcular a média de aproveitamento, usando a fórmula abaixo
// e escrever o conceito do aluno de acordo com a tabela de conceitos mais abaixo
// Média_de_Aproveitamento = N1 + N2 * 2 + N3 * 3 + Média_dos_Exercícios / 7

const prompt = require("prompt-sync")();

let nota1 = parseFloat(prompt("Nota 1: "));
let nota2 = parseFloat(prompt("Nota 2: "));
let nota3 = parseFloat(prompt("Nota 3: "));
let mediaExercicios = parseFloat(prompt("Média dos exercícios: "));

let mediaAproveitamento = (nota1 + nota2 * 2 + nota3 * 3 + mediaExercicios) / 7;

console.log("Média de aproveitamento:", mediaAproveitamento.toFixed(2));

if (mediaAproveitamento >= 9) {
  console.log("Conceito A");
} else if (mediaAproveitamento >= 7.5 && mediaAproveitamento < 9) {
  console.log("Conceito B");
} else if (mediaAproveitamento >= 6 && mediaAproveitamento < 7.5) {
  console.log("Conceito C");
} else {
  console.log("Conceito D");
}
