//FACCAT - Questão 26

//Faça um algoritmo para ler: quantidade atual em estoque, quantidade
//máxima em estoque e quantidade mínima em estoque de um produto.
//Calcular e escrever a quantidade média
//((quantidade média = quantidade máxima + quantidade mínima)/2).
//Se a quantidade em estoque for maior ou igual a quantidade média
//escrever a mensagem 'Não efetuar compra',
//senão escrever a mensagem 'Efetuar compra'.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo e comparação de qtdAtual de estoque e media ==========\n");

rl.question("Digite a quantidade atual em estoque: ", function(a){
    rl.question("Digite a quantidade máxima em estoque: ", function(b){
        rl.question("Digite a quantidade mínima em estoque: ", function(c){
            let qtdAtual = parseFloat(a);
            let qtdMax = parseFloat(b);
            let qtdMin = parseFloat(c);

            let media = (qtdMax + qtdMin)/2;
            console.log("\nA quantidade média e de", media);
            if(qtdAtual >= media){
                console.log("\nNão efetuar compra.\n");
            }else{
                console.log("\nEfetuar compra.\n");
            }
            rl.close();
        });
    });
});