//Exercicio Extra

//Área de um Triângulo

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Área de um Triângulo ==========\n");

rl.question("Digite a base do Triângulo: ", function(a){
    rl.question("Digite a altura do Triângulo: ", function(b){
        let base = parseFloat(a);
        let altura = parseFloat(b);

        let area = (base * altura)/2;
        console.log("\nA área do Triângulo é", area.toFixed(2),"\n");
        rl.close();
    }); 
});