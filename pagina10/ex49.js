// Acrescente uma mensagem 'NOVO CÁLCULO (S/N)?' ao final do exercício [48]. Se for
// respondido 'S' deve retornar e executar um novo cálculo, caso contrário deverá encerrar o algoritmo

const prompt = require("prompt-sync")();

let pergunta = "S";

while (pergunta === "S") {
  let nota1 = parseFloat(prompt("Digite a primeira nota: "));
  let nota2 = parseFloat(prompt("Digite a segunda nota: "));

  while (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
    console.log("Por favor, insira valores válidos entre 0 e 10!");
    nota1 = parseFloat(prompt("Digite a primeira nota: "));
    nota2 = parseFloat(prompt("Digite a segunda nota: "));
  }

  let soma = nota1 + nota2;
  let media = soma / 2;
  console.log(`Sua média é ${media.toFixed(2)}`);

  pergunta = prompt("NOVO CÁLCULO (S/N)? ").toUpperCase()[0];
  console.log("");
}

console.log("Até mais!");
