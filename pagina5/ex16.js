// 16) As maçãs custam R$ 1,30 cada se forem compradas menos de uma dúzia, e R$ 1,00 se forem
// compradas pelo menos 12. Escreva um programa que leia o número de maçãs compradas, calcule e
// escreva o custo total da compra

process.stdout.write("Digite quantas maçãs você comprou: ")

process.stdin.on("data", (input) => {
    let valorMaca
    switch (input) {
        case input < 12:
            valorMaca = input * 1.30
            console.log(`As maçãs custam R$${valorMaca}`)
            break
        default:
            valorMaca = input * 1.0
            console.log(`As maçãs custam R$${resultadoMaca}`)
            break
    }
    process.exit(0)
})  