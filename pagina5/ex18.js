// Ler o ano atual e o ano de nascimento de uma pessoa. Escrever uma mensagem que diga se ela
// poderá ou não votar este ano (não é necessário considerar o mês em que a pessoa nasceu)

const prompt = require("prompt-sync")();

let anoAtual = parseInt(prompt("Digite o ano em que você está: "));
let anoNascimento = parseInt(prompt("Digite o ano em que você nasceu: "));

let maioridade = anoAtual - anoNascimento;

if (maioridade <= 17) {
  console.log(`Idade: ${maioridade}\nVocê ainda não pode votar...`);
} else {
  console.log(`Idade: ${maioridade}\nVocê pode e deve votar...`);
}
