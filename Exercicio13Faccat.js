//FACCAT - Questão 13

//Faça um algoritmo que leia três notas de um aluno, calcule e escreva
//a média final deste aluno. Considerar que a média é ponderada e que o
//peso das notas é 2, 3 e 5. Fórmula para o cálculo da média final é:
//mediafinal = (nl*2+n2*3+n3*5)/10

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo da média ponderada do aluno ==========\n");

rl.question("Digite sua primeira nota: ", function(num){
    rl.question("Digite sua segunda nota: ", function(num1){
        rl.question("Digite sua terceira nota: ", function(num2){
            let n1 = parseFloat(num);
            let n2 = parseFloat(num1);
            let n3 = parseFloat(num2);

            let media = ((n1 * 2 + n2 * 3 + n3 * 5)/10);
            console.log("\nA média final do aluno e de", media.toFixed(1),"\n");
            rl.close();
        });
    });
});