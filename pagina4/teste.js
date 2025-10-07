const questions = ["Qual seu nome?", "Qual seu sobrenome?"];
const answers = [];

const getQuestion = (index = 0) => {
  process.stdout.write(questions[index]);
};

getQuestion();

process.stdin.on("data", (answer) => {
  answers.push(answer.toString());

  if (answers.length >= questions.length) {
    console.log(`S
        eu nome completo é: ${answers[0]} ${answers[1]}`);
    process.exit(0);
  }

  getQuestion(answers.length);
});
