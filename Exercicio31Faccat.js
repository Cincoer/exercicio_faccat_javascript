//FACCAT - Questão 31

//Ler 3 valores (A, B e C) representando as medidas dos lados de um
//triângulo e escrever se formam ou não um triângulo.
//OBS: para formar um triângulo, o valor de cada lado deve ser menor
//que a soma dos outros 2 lados.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula o três valores e diz se forma um triângulo ==========\n");

rl.question("Digite o 1º valor: ", function(num){
    rl.question("Digite o 2º valor: ", function(num1){
        rl.question("Digite o 3º valor: ", function(num2){
            let a = parseFloat(num);
            let b = parseFloat(num1);
            let c = parseFloat(num2); 

            if((a < b + c) && (b < a + c) && (c < a + b)){
                console.log("\nOs valores formam um triângulo.\n")
            }else{
                console.log("\nOs valores não formam um triângulo.\n")
            }
            rl.close();
        });
    });
});