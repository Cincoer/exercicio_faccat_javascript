//FACCAT - Questão 40

//Faça um algoritmo para ler: a descrição do produto (nome), a
//quantidade adquirida e o preço unitário. Calcular e escrever o
//total (total = quantidade adquirida * preço unitário), o desconto
//e o total a pagar (total a pagar = total - desconto), sabendo-se que:
//- Se quantidade <= 5 o desconto será de 2%
//- Se quantidade > 5 e quantidade <=10 o desconto será de 3%
//- Se quantidade > 10 o desconto será de 5%

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo de Compra de um Produto ==========\n");

rl.question("Digite o nome do produto: ", function(a){
    rl.question("Digite a quantidade adquirida: ", function(b){
        rl.question("Digite o preço unitário: R$", function(c){
            let produto = a;
            let qtd = parseInt(b);
            let precoUnitario = parseFloat(c);
            
            let total = qtd * precoUnitario;

            //IF Ternário
            let desconto = (qtd > 5) 
                ? total * 0.02
                : (qtd <= 10)
                    ? total * 0.03
                    : total * 0.05;
                
            let totalPagar = total - desconto;

            console.log("\nResumo da Compra:\n");
            console.log("Produto:", produto);
            console.log("Total: R$", total.toFixed(2));
            console.log("Desconto: R$", desconto.toFixed(2));
            console.log("Total a Pagar: R$", totalPagar.toFixed(2),"\n");
            rl.close();
        });
    });
});