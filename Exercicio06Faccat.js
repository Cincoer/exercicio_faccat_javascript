//FACCAT - Questão 06
//Escreva um algoritmo para ler as dimensões de um retângulo (base e altura), calcular e escrever a área do retângulo.

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Operação para calcular a área de um retângulo ==========\n");

rl.question("Digite a base do retângulo: ", function(num) {
    rl.question("Digite a altura do retângulo: ", function(num1) {
        let base = parseInt(num);
        let altura = parseInt(num1);
        let area = base * altura;
        console.log("\nA área do retângulo é", area,".\n");
        rl.close();
    });
});