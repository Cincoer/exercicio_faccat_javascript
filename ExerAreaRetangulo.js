//Exercicio Extra

//Área de um Retângulo

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Área de um Retângulo ==========\n");

rl.question("Digite a base do Retângulo: ", function(a){
    rl.question("Digite a altura do Retângulo: ", function(b){
        let base = parseFloat(a);
        let altura = parseFloat(b);

        let area = base * altura;
        console.log("\nA área do Retângulo é", area.toFixed(2),"\n");
        rl.close();
    }); 
});