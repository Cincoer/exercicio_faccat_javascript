//FACCAT - Questãp 05
//Escreva um algoritmo para ler um valor (do teclado) e escrever (na tela) o seu antecessor.

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n=== Exercício: Descobrir o antecessor de um número ===\n");

rl.question("Digite um número: ", function(numero) {
  let valor = parseInt(numero);
  console.log("\nO antecessor de " + valor + " é: " + (valor - 1));
  rl.close();
});