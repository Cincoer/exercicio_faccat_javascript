//FACCAT - Questão 25

//Faça um algoritmo para ler: número da conta do cliente, saldo, débito
//e crédito. Após, calcular e escrever o saldo atual (saldo atual saldo
//débito + crédito). Também testar se saldo atual for maior ou igual a
//zero escrever a mensagem 'Saldo Positivo', senão escrever a mensagem
//'Saldo Negativo'.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo para ver o saldo do banco positivo ou negativo ==========\n");

rl.question("Digite o número da conta: ", function(a){
    rl.question("Digite o saldo: R$", function(b){
        rl.question("Digite o débito: R$", function(c){
            rl.question("Digite o crédito: R$", function(d){
                let conta = parseInt(a);
                let saldo = parseFloat(b);
                let debito = parseFloat(c);
                let credito = parseFloat(d);

                let saldoAtual = saldo - debito + credito;
                
                if(saldoAtual >= 0) {
                    console.log("\nO saldo atual da conta", conta,"é: R$", saldoAtual.toFixed(2),"\n");
                    console.log("Saldo Positivo. \n");
                }else{
                    console.log("\nO saldo atual da conta", conta,"é: R$", saldoAtual.toFixed(2),"\n");
                    console.log("Saldo Negativo. \n");
                }   
                rl.close();
            });
        });
    });
});