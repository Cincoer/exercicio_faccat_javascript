//FACCAT - Questão 20

//Ler dois valores (considere que não serão lidos valores iguais)
//e escrevê-los em ordem crescente.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula dois numeros e ordena em ordem crescente ==========\n");

rl.question("Digite um número: ", function(a){
    rl.question("Digite outro número: ", function(b){
        let num = parseFloat(a);
        let num1 = parseFloat(b);

        if(num < num1){
            console.log("\nOrdem crescente:",num,"-",num1,"\n");
        }else{
            console.log("\nOrdem crescente:",num1,"-",num,"\n");
        }
        rl.close();
    });
});