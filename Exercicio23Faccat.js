//FACCAT - Questão 23

//Para o enunciado a seguir foi elaborado um algoritmo em Português
//Estruturado que contém erros, identifique os erros no algoritmo
//apresentado abaixo:
//Enunciado: Tendo como dados de entrada o nome, a altura e o sexo
//(M ou F) de uma pessoa, calcule e mostre seu peso ideal, utilizando as
//seguintes fórmulas:
//- para sexo masculino: peso ideal = (72.7* altura) - 58
//- para sexo feminino: peso ideal = (62.1 * altura) - 44.7

//inicio
//  ler nome
//  ler sexo
//  se sexo M então
//    peso ideal <- (72.7 altura) - 58
//  senão
//    peso ideal <- (62.1 altura) - 44.7
//  fim se
//  escrever peso ideal
//fim

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Operação para saber seu Peso Ideal ==========\n");

rl.question("Digite seu nome: ", function(a){
    rl.question("Digite sua altura: ", function(b){
        console.log("\nM para Maculino e F para Feminino");
        rl.question("Digite seu sexo de nascimento(M/F): ", function(c){
            let nome = a;
            let altura = parseFloat(b);
            let sexo = c;
            
            if(sexo = "M"){
                let peso = (72.7 * altura) - 58;
                console.log("\nO peso ideal de", nome, "é de", peso.toFixed(2),"\n");
            }else{
                let peso = (62.1 * altura) - 44.7;
                console.log("\nO peso ideal de", nome, "é de", peso.toFixed(2),"\n");
            }
            rl.close();
        });
    });
});