//FACCAT - Questão 18

//Ler o ano atual e o ano de nascimento de uma pessoa. Escrever uma
//mensagem que diga se ela poderá ou não votar este ano (não é
//necessário considerar o mês em que a pessoa nasceu).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a idade por ano para votação ==========\n");

rl.question("Digite o ano que você nasceu: ", function(num){
    rl.question("Digite o ano atual: ", function(num1){
        let anoNasc = parseInt(num);
        let anoAtual = parseInt(num1);

        let idade = anoAtual - anoNasc;
        if(idade >= 17 ){
            console.log("\nA sua idade é de", idade,"anos. Você pode votar este ano.\n");
        }else{
            console.log("\nA sua idade é de", idade,"anos. Você não pode votar este ano.\n")
        }
        rl.close();
    });
});