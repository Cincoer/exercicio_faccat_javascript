//FACCAT - Questão 24

////Ler o salário fixo e o valor das vendas efetuadas pelo vendedor de
//uma empresa. Sabendo-se que ele recebe uma comissão de 3% sobre o
//total das vendas até R$ 1.500,00 mais 5% sobre o que ultrapassar
//este valor, calcular e escrever o seu salário total.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a soma do salario mais comissao ==========\n");

rl.question("Digite seu salário: ", function(a){
    rl.question("Digite o valor das vendas: ", function(b){
        let salario = parseFloat(a);
        let vendas = parseFloat(b);
        let comissao 

        if(vendas <= 1500){
            comissao = vendas * 0.03
        }else{
            comissao = 1500 * 0.03 + (vendas - 1500) * 0.05;
        }
        let salarioTotal = salario + comissao;
        console.log("\nO salário total e de R$", salarioTotal.toFixed(2),"\n");
        rl.close();
    });
});