//FACCAT - Questão 27

//Ler um valor e escrever se é positivo, negativo ou zero.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Mostra se o numero e positivo, negativo ou zero ==========\n");

rl.question("Digite um número: ", function(a){
    let num = parseInt(a);

    if(num > 0){
        console.log("\nO número e Positivo.\n");
    }else if (num < 0){
        console.log("\nO número e Negativo.\n");
    }else{
        console.log("\nO número e Zero.\n")
    }
    rl.close();
});