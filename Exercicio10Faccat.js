//FACCAT - Exercicio 10

//O custo de um carro novo ao consumidor é a soma do custo de fábrica com
//a porcentagem do distribuidor e dos impostos (aplicados ao custo de fábrica).
//Supondo que o percentual do distribuidor seja de 28% e os impostos de 45%,
//escrever um algoritmo para ler o custo de fábrica de um carro, calcular e
//escrever o custo final ao consumidor.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcular o custo de fábrica de um carro e mostrar o custo final ==========\n");

rl.question("Digite o custo de fábrica do carro: ", function(num){
    let custoFabrica = parseFloat(num);
    let porcDistribuidor = custoFabrica * 0.28;
    let imposto = custoFabrica * 0.45;
    let custoFinal = custoFabrica + porcDistribuidor + imposto;
    console.log("\nSe o custo de fábrica do carro for R$", custoFabrica, ", o custo final ao consumidor será R$",custoFinal.toFixed(2),"\n");
    rl.close();
});