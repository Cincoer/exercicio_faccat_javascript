//Exercicio Extra

//Área de um Quadrado

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Área de um Quadrado ==========\n");

rl.question("Digite o lado do Quadrado: ", function(a){
    let lado = parseInt(a);

    let area = lado * lado;
    console.log("\nA área do Quadrado é", area.toFixed(2),"\n");
    rl.close();
});