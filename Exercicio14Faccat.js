//FACCAT -Questão 14

//Ler um valor e escrever a mensagem É MAIOR QUE 10! se o valor lido for
//maior que 10, caso contrário escrever NÃO É MAIOR QUE 10!

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcular se o numero e maior ou menor que 10 ==========\n");

rl.question("Digite um numero: ", function(n){
    let num = parseInt(n);
    if(num > 10) {
        console.log("\nO número", num, "é maior que 10!\n");
    }else{
        console.log("\nO número", num, "é menor que 10!\n");
    };
    rl.close();
});