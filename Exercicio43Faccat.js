//FACCAT - Questão 43

// Seja o seguinte algoritmo:

//inicio
//  ler a, b, c
//  se (a < b+c) e (b < a+c) e (c < a+c) entao
//      se (a=b) e (b=c) entao
//          mens <- 'Triângulo Equilátero'
//      senao
//          se (a=b) ou (b=c) ou (a=c) entao
//              mens <- 'Triângulo Esósceles'
//          senao
//              mens <- 'Triângulo Escaleno'
//          fimse
//      fimse
//  senao
//      mens <- 'Não e possível formar um Triângulo'
//  fimse
//  escrever mens
//fim

//Faça um teste de mesa e complete o quadro a seguir para os seguintes
//valores das variáveis:

// Tabela Variaveis
// | A | B | C |              Mens                   |
// |-------------------------------------------------|
// | 1 | 2 | 3 | Não é possível formar um triângulo. |
// | 2 | 4 | 5 |        Triângulo escaleno.          |
// | 3 | 2 | 4 |        Triângulo escaleno.          |
// | 4 | 4 | 4 |       Triângulo equilátero.         |
// | 5 | 3 | 3 |        Triângulo isósceles.         |

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula qual tipo de triângulo ==========\n");

rl.question("Digite o valor do lado A: ", function(num){
    rl.question("Digite o valor do lado B: ", function(num1){
        rl.question("Digite o valor do lado C: ", function(num2){
            let a = parseFloat(num);
            let b = parseFloat(num1);
            let c = parseFloat(num2);

            //IF Ternário
            let mens = (a < b+c) && (b < a+c) && (c < a+b)
            ?(a===b && b===c)
                ? "Triângulo Equilátero."
                : (a===b || b===c || a===c)
                    ? "Triângulo Isósceles."
                    : "Triângulo Escaleno."
            : "Não e possível formar um Triângulo."

            console.log("\nOs valores formam um",mens,"\n");
            rl.close();
        });
    });
});