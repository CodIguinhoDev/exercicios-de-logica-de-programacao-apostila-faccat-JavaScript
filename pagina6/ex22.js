// A jornada de trabalho semanal de um funcionário é de 40 horas. O funcionário que trabalhar mais
// de 40 horas receberá hora extra, cujo cálculo é o valor da hora regular com um acréscimo de 50%.
// Escreva um algoritmo que leia o número de horas trabalhadas em um mês, o salário por hora e escreva
// o salário total do funcionário, que deverá ser acrescido das horas extras, caso tenham sido trabalhadas
// (considere que o mês possua 4 semanas exatas).

const prompt = require("prompt-sync")();

let salarioHora = parseFloat(prompt("Digite quanto você ganha por hora: "));
let horasTrabalhadas = parseFloat(
  prompt("Digite quantas horas você trabalhou no mês: ")
);

const jornadaMensal = 40 * 4; // 160h
let horasExtras = 0;

if (horasTrabalhadas > jornadaMensal) {
  horasExtras = horasTrabalhadas - jornadaMensal;
}

let salarioTotal =
  salarioHora * horasTrabalhadas + horasExtras * salarioHora * 0.5;

console.log(`Salário total: R$${salarioTotal.toFixed(2)}`);
