//FACCAT - Questão 07
//Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e
//dias e escreva a idade dessa pessoa expressa apenas em dias. Considerar ano
//com 365 dias e mês com 30 dias.

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Operação para saber quantos dias você viveu ==========\n");

//10 variaveis

rl.question("Digite o dia do seu nascimento: ", function(num){
    rl.question("Digite o mês do seu nascimento: ", function(num1){
        rl.question("Digite o ano do seu nascimento: ", function(num2){
            rl.question("\nDigite o dia atual: ", function(num3){
                rl.question("Digite o mês atual: ", function(num4){
                    rl.question("Digite o ano atual: ", function(num5){
                        let diaNasc = parseInt(num);
                        let mesNasc = parseInt(num1);
                        let anoNasc = parseInt(num2);

                        let diaAtual = parseInt(num3);
                        let mesAtual = parseInt(num4);
                        let anoAtual = parseInt(num5);

                        let diaTotal = diaAtual - diaNasc;
                        let mesTotal = mesAtual - mesNasc;
                        let anoTotal = anoAtual - anoNasc;
                        let totalDias = anoTotal * 365 + mesTotal * 30 + diaTotal;
                        console.log("\nA idade em dias é: ", totalDias,".\n");
                        rl.close();
                    });
                });
            });
        });
    });
});