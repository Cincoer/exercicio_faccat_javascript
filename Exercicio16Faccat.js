//FACCAT - Questão 16

//As maçãs custam R$ 1,30 cada se forem compradas menos de uma dúzia,
//e R$ 1,00 se forem compradas pelo menos 12. Escreva um programa que leia
//o número de maçãs compradas, calcule e escreva o custo total da compra.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo de custo na compra de maçãs por quantidade ==========\n");

rl.question("Digite o numero de maçãs compradas: ", function(num){
    let macas = parseInt(num);

    if(macas >= 12){
        let custoTotal = macas * 1;
        console.log("\nO custo total da compra e de R$", custoTotal.toFixed(2),"\n");
    }else{
        let custoTotal = macas * 1.30;
        console.log("\nO custo total da compra e de R$", custoTotal.toFixed(2),"\n");
    }
    rl.close();
});