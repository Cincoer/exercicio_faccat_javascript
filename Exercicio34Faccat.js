//FACCAT - Questão 34

//Seja o seguinte algoritmo:
//inicio
// ler x
// ler y
// z <- (x*y) + 5
// se z <= 0 entao
//    resposta <- "A"
// senao
//    se z <= 100 entao
//       resposta <- "B"
//    senao
//       resposta <- "C"
//    fimse
// fimse
//fim

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Complete a tabela ==========\n");

   //Tabela "Variaveis"
   //  X  | Y  |  Z  | Resposta |
   //  3  | 2  | 11  |    B     |
   // 150 | 3  | 455 |    C     |
   //  7  | -1 | -2  |    A     |
   // -2  | 5  | -5  |    A     |
   // 50  | 3  | 155 |    C     |

rl.question("Digite o valor X: ", function(a){
    rl.question("Digite o valor Y: ", function(b){
        let X = parseInt(a);
        let Y = parseInt(b);
        let Z = (X * Y) + 5;
        let resposta

        if (Z <= 0){
            resposta = "A";
        }else{
            if (Z <= 100){
                resposta = "B";
            }else{
                resposta = "C";
            }
        }
        console.log("\nZ =", Z);
        console.log("A resposta é", resposta,"\n")
        rl.close();
    });
});