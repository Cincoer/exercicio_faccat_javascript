//Exercicio Extra

//Área de um Circulo

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Área de um Circulo ==========\n");

rl.question("Digite o raio do círculo: ", function(a){
    let raio = parseFloat(a);

    let pi = 3.14159;
    let area = pi * (raio * raio)

    console.log("\nA área do círculo e de", area.toFixed(2),"\n");
    rl.close();
});