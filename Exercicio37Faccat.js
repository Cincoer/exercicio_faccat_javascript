//FACCAT - Questão 37

//Uma fruteira está vendendo frutas com a seguinte tabela de preços:
//                Morango                Maçã
//Até 5 Kg        R$ 2,50 por Kg         R$ 1,80 por Kg
//Acima de 5 Kg   R$ 2,20 por Kg         R$ 1,50 por Kg

//Se o cliente comprar mais de 8 Kg em frutas ou o valor total da
//compra ultrapassar R$ 25,00, receberá ainda um desconto de 10% sobre
//este total. Escreva um algoritmo para ler a quantidade (em Kg) de
//morangos e a quantidade (em Kg) de maças adquiridas e escreva o valor a
//ser pago pelo cliente

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calacula o preço final em (Kg) em uma frutaria ==========\n");

rl.question("Digite a quantidade de morangos (Kg): ", function(a){
    rl.question("Digite a quantidade de maçãs (Kg): ", function(b){
        let kgMorango = parseFloat(a);
        let kgMaca = parseFloat(b);

        //IF Ternário
        let precoMorango = kgMorango <= 5
            ? kgMorango * 2.50
            : kgMorango * 2.20;

        let precoMaca = kgMaca <= 5 
            ? kgMaca * 1.80
            : kgMaca * 1.50;

        let total = precoMorango + precoMaca;
        total = (kgMorango + kgMaca > 8 || total > 25)
            ? total * (9/10)
            : total;
        console.log("\nValor a pagar: R$", total.toFixed(2),"\n");
        rl.close();
    });
});