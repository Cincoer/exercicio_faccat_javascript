//FACCAT - Questão 21

//Ler a hora de início e a hora de fim de um jogo de Xadrez
//(considere apenas horas inteiras, sem os minutos) e calcule a duração
//do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é
//de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a quantidade de horas de um jogo de Xadrez ==========\n");

rl.question("Digite a hora inicial do jogo de Xadrez: ", function(a){
    rl.question("Digite a hora final do jogo de Xadrez: ", function(b){
        let inicio = parseInt(a);
        let final = parseInt(b);

        if(final > inicio){
            let duracao = final - inicio;
            console.log("\nA duração do jogo foi de", duracao,"hora(s).\n");
        }else{
            let duracao = (24 - inicio) + final;
            console.log("\nA duração do jogo foi de", duracao,"hora(s).\n");
        }
        
        rl.close();
    });
});