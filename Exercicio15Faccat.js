//FACCAT - Questão 15

//Ler um valor e escrever se é positivo ou negativo
//(considere o valor zero como positivo).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo para descubrir se o numero e positivo ou negativo ==========\n");

rl.question("Digite um número: ", function(n){
    let num = parseInt(n);
    if (num >= 0 ){
        console.log("\nO número e positivo.\n");
    }else{
        console.log("\nO número e negativo.\n");
    }
    rl.close();
});