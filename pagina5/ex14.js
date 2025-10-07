// 14) Ler um valor e escrever a mensagem É MAIOR QUE 10! se o valor lido for maior que 10, caso
// contrário escrever NÃO É MAIOR QUE 10

process.stdout.write("Digite um número: ");

process.stdin.on("data", (input) => {
  if (input < 10) {
    console.log("Menor que 10");
  } else if (input == 10) {
    console.log("Igual a 10");
  } else {
    console.log("Maior que 10");
  }
  process.exit(0);
});
