//Exercicio Extra

//Calculo de Divisão

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo de Divisão ==========\n");

rl.question("Digite o dividendo: ", function(a){
    rl.question("Digite o divisor: ", function(b){
        let num = parseFloat(a);
        let num1 = parseFloat(b);

        if(num1 === 0){
            console.log("\nErro: divisão por zero não é permitida.\n");
        }else{
            let resultado = num / num1;
            console.log("\nResultado da Divisão =", resultado.toFixed(2),"\n");
        }
        rl.close();
    });
});