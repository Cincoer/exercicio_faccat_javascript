//FACCAT - Questão 30

//Ler 3 valores (considere que não serão informados valores iguais) e
//escrevê-los em ordem crescente.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Coloca os valore em ordem crescente ==========\n");

rl.question("Digite o 1º valor: ", function(a){
    rl.question("Digite o 2º valor: ", function(b){
        rl.question("Digite o 3º valor: ", function(c){
        let n1 = parseFloat(a);
        let n2 = parseFloat(b);
        let n3 = parseFloat(c);

        if ((n1 < n2) && (n1 < n3)) {
            if (n2 < n3) {
                console.log("\nA ordem crescente: ", n1, ",", n2, ",", n3,"\n");
            } else {
                console.log("\nA ordem crescente: ", n1, ",", n3, ",", n2,"\n");
            }
        }

        if ((n2 < n1) && (n2 < n3)) {
            if (n1 < n3) {
                console.log("\nA ordem crescente: ", n2, ",", n1, ",", n3,"\n");
            } else {
                console.log("\nA ordem crescente: ", n2, ",", n3, ",", n1,"\n");
            }
        }

        if ((n3 < n1) && (n3 < n2)) {
            if (n1 < n2) {
                console.log("\nA ordem crescente: ", n3, ",", n1, ",", n2,"\n");
            } else {
                console.log("\nA ordem crescente: ", n3, ",", n2, ",", n1,"\n");
            }
        }

        rl.close();
        });
    });
});