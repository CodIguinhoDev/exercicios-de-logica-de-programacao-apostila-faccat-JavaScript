// Escreva um algoritmo que leia as idades de 2 homens e de 2 mulheres (considere que as idades
// dos homens serão sempre diferentes entre si, bem como as das mulheres). Calcule e escreva a soma
// das idades do homem mais velho com a mulher mais nova, e o produto das idades do homem mais
// novo com a mulher mais velha

const prompt = require("prompt-sync")();

let homem1 = parseInt(prompt("Idade do primeiro homem: "));
let homem2 = parseInt(prompt("Idade do segundo homem: "));
let mulher1 = parseInt(prompt("Idade da primeira mulher: "));
let mulher2 = parseInt(prompt("Idade da segunda mulher: "));

let maisVelho, maisNovo;
let maisVelha, maisNova;

if (homemulher1 > homem2) {
  maisVelho = homem1;
  maisNovo = homem2;
} else {
  maisVelho = homem2;
  maisNovo = homem1;
}

if (mulher1 > mulher2) {
  maisVelha = mulher1;
  maisNova = mulher2;
} else {
  maisVelha = mulher2;
  maisNova = mulher1;
}

let soma = maisVelho + maisNova;
let produto = maisNovo * maisVelha;

console.log(`Soma do homem mais velho com a mulher mais nova: ${soma}`);
console.log(`Produto do homem mais novo com a mulher mais velha: ${produto}`);
