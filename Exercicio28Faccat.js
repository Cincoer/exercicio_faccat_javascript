//FACCAT - Questão 28

////Ler 3 valores (considere que não serão informados valores iguais)
//e escrever o maior deles.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n==========  Declarar o maior número dos três pedidos. ==========\n");

rl.question("Digite o 1º número: ", function(a){
    rl.question("Digite o 2º número: ", function(b){
        rl.question("Digite o 3º número: ", function(c){
            let num1 = parseInt(a);
            let num2 = parseInt(b);
            let num3 = parseInt(c);

            if((num1 > num2) && (num1 > num3)){
                console.log("\nO maior valor é", num1,"\n");
            }else if((num2 > num1) && (num2 > num3)) {
                console.log("\nO maior valor é", num2,"\n");
            } else {
            console.log("\nO maior valor é", num3,"\n");
            }
            rl.close()
        });
   }); 
});