//FACCAT - Questão 33

//Ler dois valores e imprimir uma das três mensagens a seguir:
//'Números iguais', caso os números sejam iguais
//'Primeiro é maior', caso o primeiro seja maior que o segundo;
//'Segundo maior', caso o segundo seja maior que o primeiro

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Compara os dois valores e diz qual e o maior ou se sao iguais ==========\n");

rl.question("Digite o 1º valor: ", function(a){
    rl.question("Digite o 2º valor: ", function(b){
        let num = parseInt(a);
        let num1 = parseInt(b);

        if(num === num1){
            console.log("\nOs números são iguais.\n")
        }else{
            if(num < num1){
                console.log("\nO segundo valor e maior.\n");
            }else{
                console.log("\nO primeiro valor e maior.\n");
            }
        }
        rl.close();
    });
});