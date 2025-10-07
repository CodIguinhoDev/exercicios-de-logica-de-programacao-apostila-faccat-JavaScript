// 21) Ler a hora de início e a hora de fim de um jogo de Xadrez (considere apenas horas inteiras, sem os
// minutos) e calcule a duração do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é
// de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte.

const prompt = require("prompt-sync")();

let horaInicio = parseInt(prompt("Início do jogo: "));
let horaFim = parseInt(prompt("Fim do jogo: "));
let duracaoJogo = horaFim - horaInicio;
let horaMaxima = 24;

if (horaFim > horaInicio) {
  console.log(`Que jogo rapido 🫢\nDuração: ${duracaoJogo} horas`);
} else if (horaFim < horaInicio) {
  duracaoJogo = horaMaxima - horaInicio + horaFim;
  console.log(
    `Que jogo demorado hein 🙂‍↕️\nO jogo durou ${duracaoJogo} horas`
  );
} else {
  console.log(`O jogo durou 24h`);
}
