//Atividade Extra

//Antecessor e Sucessor de um número

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Antecessor e Sucessor de um número ==========\n");

rl.question("Digite um número inteiro: ", function(a){
    let num = parseInt(a);

    let sucessor = num + 1;
    let antecessor = num - 1;

    console.log("\nNúmero digitado:", num);
    console.log("Antecessor:", antecessor);
    console.log("Sucessor:", sucessor,"\n");
    rl.close();
});