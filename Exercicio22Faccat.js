//FACCAT - Questão 22

//A jornada de trabalho semanal de um funcionário é de 40 horas.
//O funcionário que trabalhar mais de 40 horas receberá hora extra,
//cujo cálculo é o valor da hora regular com um acréscimo de 50%.
//Escreva um algoritmo que leia o número de horas trabalhadas em um
//mês, o salário por hora e escreva o salário total do funcionário,
//que deverá ser acrescido das horas extras, caso tenham sido
//trabalhadas (considere que o mês possua 4 semanas exatas).

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo do salario final do funcionário ==========\n");

rl.question("Digite o número de horas trabalhadas no mês: ", function(a){
    rl.question("Digite o valor do salário por hora: ", function(b){
        let horas = parseFloat(a);
        let salarioHora = parseFloat(b);
        if(horas <= 160){
            let salarioTotal = horas * salarioHora;
            console.log("\nO salário total do funcionário é de R$", salarioTotal.toFixed(2),"\n");
        }else{
            let horasExtras = horas - 160;
            let salarioNormal = 160 * horas;
            let salarioExtra = horasExtras * (horas * 1.5);
            let salarioTotal = salarioNormal + salarioExtra;
            console.log("\nO salário total do funcionário é de R$", salarioTotal.toFixed(2),"\n");
        }
        rl.close();
    });
});