// Uma empresa quer verificar se um empregado está qualificado para a aposentadoria ou não. Para
// estar em condições, um dos seguintes requisitos deve ser satisfeito:
// - Ter no mínimo 65 anos de idade. ok
// - Ter trabalhado no mínimo 30 anos. ok
// - Ter no mínimo 60 anos e ter trabalhado no mínimo 25 anos.
// Com base nas informações acima, faça um algoritmo que leia: o número do empregado (código), o ano
// de seu nascimento e o ano de seu ingresso na empresa. O programa deverá escrever a idade e o tempo
// de trabalho do empregado e a mensagem 'Requerer aposentadoria' ou 'Não requerer'

const prompt = require("prompt-sync")();

console.log("INSS");
console.log("");

let numeroTrabalhador = parseInt(
  prompt("Digite seu códido de reconhecimento: ")
);
let anoNascimento = parseInt(prompt("Ano de nascimento: "));
let tempoDeEmpresa = parseFloat(
  prompt("Digite o ano em que você entrou na empresa: ")
);

let idadeTrabalhador = 2025 - anoNascimento;
let tempoDeTrabalho = 2025 - tempoDeEmpresa;

if (
  (idadeTrabalhador >= 60 && tempoDeEmpresa >= 25) ||
  idadeTrabalhador >= 65 ||
  tempoDeTrabalho >= 30
) {
  console.log(
    `Requer aposentadoria!\nNúmero do trabalhador: ${numeroTrabalhador}\nSua idade: ${idadeTrabalhador} anos\nTempo de trabalho: ${tempoDeTrabalho} anos`
  );
} else {
  console.log(
    `Não Requer aposentadoria!\nNúmero do trabalhador: ${numeroTrabalhador}\nSua idade: ${idadeTrabalhador} anos\nTempo de trabalho: ${tempoDeTrabalho} anos`
  );
}
