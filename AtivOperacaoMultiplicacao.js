//Exercicio Extra

//Calculo de Multiplicação

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo de Multiplicação ==========\n");

rl.question("Digite um número: ", function(a){
    rl.question("Digite outro número: ", function(b){
        let num = parseInt(a);
        let num1 = parseInt(b);

        let vezes = num * num1;

        console.log("\nResultado da Multiplicação =", vezes,"\n");
        rl.close();
    });
});