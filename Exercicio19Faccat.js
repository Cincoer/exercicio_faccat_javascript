//FACCAT - Questão 19

//Ler dois valores (considere que não serão lidos valores iguais) e
//escrever o maior deles.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula o maior número ==========\n");

rl.question("Digite um número: ", function(num){
    rl.question("Digite outro número: ", function(num1){
        let n1 = parseInt(num);
        let n2 = parseInt(num1);

        if(n1 > n2){
            console.log("\nO número",n1,"e maior que",n2,"\n");
        }else{
            console.log("\nO número",n2,"e maior que",n2,"\n");
        }
        rl.close();
    });
});