//FACCAT - Questão 12

//Escreva um algoritmo para ler uma temperatura em graus Fahrenheit,
//calcular e escrever o valor correspondente em graus Celsius (baseado
//na fórmula abaixo): C/5 = F-32/9
//Observação: Para testar se a sua resposta está correta saiba que
//100°C = 212F

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo que converte Fahrenheit em Celsius ==========\n");

rl.question("Digite a temperatura em Fahrenheit: ", function(num){
    let f = parseFloat(num);
    let c = 5 * ((f - 32)/9);
    console.log("\nA conversão para Celsius e de", c.toFixed(2), "ºC.\n");
    rl.close();
});