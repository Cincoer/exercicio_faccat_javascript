//FACCAT - Questão 17

//Ler as notas da la. e 2a. avaliações de um aluno. Calcular a média
//aritmética simples e escrever uma mensagem que diga se o aluno foi
//ou não aprovado (considerar que nota igual ou maior que 6 o aluno
//é aprovado). Escrever também a média calculada.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a média de duas notas de alunos ==========\n");

rl.question("Digite a nota da 1º Avaliação: ", function(num){
    rl.question("Digite a nota da 2º Avaliação: ", function(num1){
        let nota1 = parseFloat(num);
        let nota2 = parseFloat(num1);

        let media = (nota1 + nota2)/2
        if(media >= 6){
            console.log("\nAluno aprovado com média de", media.toFixed(1),"\n");
        }else{
            console.log("\nAluno reprovado com média de", media.toFixed(1),"\n");
        }
        rl.close();
    });
});