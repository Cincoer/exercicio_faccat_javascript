//Exercicio Extra

//Calculo de Soma

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo de Soma ==========\n");

rl.question("Digite um número: ", function(a){
    rl.question("Digite outro número: ", function(b){
        let num = parseInt(a);
        let num1 = parseInt(b);

        let soma = num + num1;

        console.log("\nResultado da soma =", soma,"\n");
        rl.close();
    });
});