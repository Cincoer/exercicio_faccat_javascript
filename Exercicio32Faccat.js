//FACCAT - Questão 32

//Ler o nome de 2 times e o número de gols marcados na partida
//(para cada time). Escrever o nome do vencedor. Caso não haja vencedor
//deverá ser impressa a palavra EMPATE.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula dois valores e mostra o time vencedor ou empate ==========\n");

rl.question("Digite o nome do 1º time: ", function(a){
    rl.question("Digite o número de gols marcados: ", function(b){
        rl.question("\nDigite o nome de 2º time: ", function(c){
            rl.question("Digite o número de gols marcados: ", function(d){
                let nome1 = a;
                let nome2 = c;
                let gol1 = parseInt(b);
                let gol2 = parseInt(d);

                if(gol1 < gol2){
                    console.log("\nO time vencedor é", nome2);
                    console.log("Com", gol2,"gols marcados.\n");
                }else if (gol2 < gol1){
                    console.log("\nO time vencedor é", nome1);
                    console.log("Com", gol1,"gols marcados.\n");   
                }else{
                    console.log("\nO jogo terminou em EMPATE.\n");
                }
                rl.close();
            });
        });
    });
});