//FACCAT - Questão 35

//Um posto está vendendo combustíveis com a seguinte tabela de descontos:
//Álcool - até 20 litros, desconto de 3% por litro
//Álcool - acima de 20 litros, desconto de 5% por litro
//Gasolina - até 20 litros, desconto de 4% por litro
//Gasolina - acima de 20 litros, desconto de 6% por litro
//Escreva um algoritmo que leia o número de litros vendidos e o tipo de
//combustível (codificado da seguinte forma: A-álcool, G-gasolina),
//calcule e imprima o valor a ser pago pelo cliente sabendo-se que o preço
//do litro da gasolina é R$ 3,30 e o preço do litro do álcool é R$ 2,90.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula o peço final a ser pago pelo consumidor ==========\n");

rl.question("Digite o tipo de combustível (A - Álcool, G - Gasolina): ", function(a){
    rl.question("Digite a quantidade de litros vendidos: ", function(b){
        let combustivel = a;
        let litro = parseFloat(b);
        let precoLitros
        let valorBruto
        let desconto
        let valorFinal
        
        if(combustivel === "A"){
            precoLitros = 2.90;
            if(litro <= 20){
                desconto = 3/100;
            }else{
                desconto = 5/100;
            }
        }else if(combustivel === "G"){
            precoLitros = 3.30;
            if(litro <= 20){
                desconto = 4/100;
            }else{
                desconto = 6/100;
            }
        }
        valorBruto = litro * precoLitros;
        valorFinal = valorBruto - (valorBruto * desconto);
        console.log("\nValor a ser pago: R$", valorFinal.toFixed(2),"\n");
        rl.close();
    });
});