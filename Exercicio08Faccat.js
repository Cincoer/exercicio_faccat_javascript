//FACCAT - Exercicio 08
//Escreva um algoritmo para ler o número total de eleitores de um município,
//o número de votos brancos, nulos e válidos. Calcular e escrever o percentual
//que cada um representa em relação ao total de eleitores.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a porcentagem de votos brancos, nulos e validos ==========\n");
 
//07 variaveis

rl.question("Digite o numero de eleitores do seu municipio: ", function(num){
    rl.question("\nDigite o numero de votos brancos: ", function(num1){
        rl.question("Digite o numero de votos nulos: ", function(num2){
            rl.question("Digite o numero de votos validos: ", function(num3){
                let eleitores = parseInt(num);
                let brancos = parseInt(num1);
                let nulos = parseInt(num2);
                let validos = parseInt(num3);

                if((brancos + nulos + validos) > eleitores){
                    console.log("\nErro: A soma dos votos é maior que o total de eleitores.\n");
                }else{
                let perBranco = (brancos * 100)/eleitores;
                let perNulo = (nulos * 100)/eleitores;
                let perValido = (validos * 100)/eleitores;

                console.log("\nPercentual de votos brancos: ", perBranco.toFixed(2),"%");
                console.log("Percentual de votos nulos: ", perNulo.toFixed(2),"%");
                console.log("Percentual de votos validos: ", perValido.toFixed(2),"%\n");
                }
                rl.close();
            });
        });
    });
});