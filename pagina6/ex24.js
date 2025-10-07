//  Ler o salário fixo e o valor das vendas efetuadas pelo vendedor de uma empresa. Sabendo-se que
// ele recebe uma comissão de 3% sobre o total das vendas até R$ 1.500,00 mais 5% sobre o que
// ultrapassar este valor, calcular e escrever o seu salário total.

const prompt = require("prompt-sync")();

let salario = parseFloat(prompt("Salário: "));
let vendas = parseFloat(prompt("Vendas efetuadas: "));

if (vendas <= 1500) {
  let totalVendas = vendas * 0.03;
  let salarioFinal = salario + totalVendas;
  console.log(`Total de vendas: ${totalVendas}\nSalário: ${salarioFinal}`);
} else {
  let parteNormal = 1500 * 0.03;
  let parteExtra = (vendas - 1500) * 0.05;
  let totalVendas = parteNormal + parteExtra;
  let salarioFinal = salario + totalVendas;
  console.log(`Total de vendas: ${totalVendas}\nSalário: ${salarioFinal}`);
}
