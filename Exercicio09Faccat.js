//FACCAT - Exercicio 09
//Escreva um algoritmo para ler o salário mensal atual de um funcionário e o
//percentual de reajuste. Calcular e escrever o valor do novo salário.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula o reajuste do salario ==========\n");

rl.question("Digite seu salario: ", function(num){
    rl.question("Digite o percentual do reajuste: ", function(num1){
        let salario = parseFloat(num);
        let reajuste = parseFloat(num1);
        let novosalario = salario + ((reajuste / 100) * salario);
        console.log("\nSeu novo salario é: ", novosalario.toFixed(2),"\n");
        rl.close();
    });
});
 