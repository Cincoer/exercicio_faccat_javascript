//FACCAT - Questão 29

////Ler 3 valores (considere que não serão informados valores iguais)
//e escrever a soma dos 2 maiores.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a soma dos dois maiores numeros ==========\n");

rl.question("Digite o 1º número: ", function(a){
    rl.question("Digite 0 2º número: ", function(b){
        rl.question("Digite o 3º número: ", function(c){
            let num1 = parseInt(a);
            let num2 = parseInt(b);
            let num3 = parseInt(c);
            let soma

            if((num1 < num2) && (num1 < num3)){
                soma = num2 + num3;
                console.log("\nOs dois maiores numeros são", num2,"e",num3);
                console.log("A soma deles é", soma,"\n");
            }else if((num2 < num1) && (num2 < num3)){
                soma = num1 + num3;
                console.log("\nOs dois maiores numeros são", num1,"e",num3);
                console.log("A soma deles é", soma,"\n");
            }else{
                soma = num1 + num2
                console.log("\nOs dois maiores numeros são", num1,"e",num2);
                console.log("A soma deles é", soma,"\n");
            }
            rl.close();
        });
    });
});