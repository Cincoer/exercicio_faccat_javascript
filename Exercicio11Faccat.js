//FACCAT - Exercicio 11

////Uma revendedora de carros usados paga a seus funcionários vendedores um
//salário fixo por mês, mais uma comissão também fixa para cada carro vendido
//e mais 5% do valor das vendas por ele efetuadas. Escrever um algoritmo que
//leia o número de carros por ele vendidos, o valor total de suas vendas, o
//salário fixo e o valor que ele recebe por carro vendido. Calcule e escreva
//o salário final do vendedor.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula o salario final de um funcionario de concessionária ==========\n");

rl.question("Digite seu salário fixo: ", function(num){
    rl.question("Digite  o valor Total de suas Vendas: ", function(num1){
        rl.question("Digite sua comissão por carro vendido: ",function(num2){
            rl.question("Digite o numero de carros vendidos: ", function(num3){
                let salario = parseFloat(num);
                let vendaTotal = parseFloat(num1);
                let comissao = parseFloat(num2);
                let carroVendidos =  parseInt(num3);

                let salarioFinal = salario + comissao * carroVendidos + 0.05 * vendaTotal;
                console.log("\nO salario final do vendedor é de R$", salarioFinal.toFixed(2),"\n");
                rl.close();
            });
        });
    });
});