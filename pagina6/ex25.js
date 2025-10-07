//  Faça um algoritmo para ler: número da conta do cliente, saldo, débito e crédito. Após, calcular e
// escrever o saldo atual (saldo atual = saldo - débito + crédito). Também testar se saldo atual for maior
// ou igual a zero escrever a mensagem 'Saldo Positivo', senão escrever a mensagem 'Saldo Negativo

const prompt = require("prompt-sync")();

let numeroContaCliente = parseInt(prompt("Número da conta: "));
let saldo = parseFloat(prompt("Saldo: "));
let debito = parseFloat(prompt("Débito:"));
let credito = parseFloat(prompt("Crédito: "));

let saldoAtual = saldo - debito + credito;

if (saldoAtual >= 0) {
  console.log(`Seu saldo: ${saldoAtual} => SALDO POSTIVO`);
} else {
  console.log(`Seu saldo: ${saldoAtual} => SALDO NEGATIVO`);
}
