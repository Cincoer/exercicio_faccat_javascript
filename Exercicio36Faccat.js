//FACCAT - Questão 36

//Escreva um algoritmo que leia as idades de 2 homens e de 2 mulheres
//(considere que as idades dos homens serão sempre diferentes entre si,
//bem como as das mulheres). Calcule e escreva a soma das idades do homem
//mais velho com a mulher mais nova, e o produto das idades do homem mais
//novo com a mulher mais velha.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Soma e multiplicação de idades de homem mais velho com mulher nova e ao contrario ==========\n");

rl.question("Digite a idade do 1º homem: ", function(a){
    rl.question("Digite a idade do 2º homem: ", function(b){
        rl.question("Digite a idade da 1º mulher: ", function(c){
            rl.question("Digite a idade da 2º mulher: ", function(d){
                let h1 = parseInt(a);
                let h2 = parseInt(b);
                let m1 = parseInt(c);
                let m2 = parseInt(d);

                //IF Ternário
                let homemVelho = h1 > h2 ? h1 : h2;
                let homemNovo = h1 < h2 ? h1 : h2;

                let mulherVelha = m1 > m2 ? m1 : m2;
                let mulherNova = m1 < m2 ? m1 : m2;

                let soma = homemVelho + mulherNova;
                let produto = homemNovo * mulherVelha;

                console.log("\nSoma (homem mais velho + mulher mais nova):", soma);
                console.log("Multiplicação (homem mais novo x mulher mais velha):", produto,"\n");
                rl.close();
            });
        });
    });
});