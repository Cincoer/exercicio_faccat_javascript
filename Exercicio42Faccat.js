//FACCAT - Questão 42

//Uma empresa quer verificar se um empregado está qualificado para a
//aposentadoria ou não. Para estar em condições, um dos seguintes
//requisitos deve ser satisfeito:

//- Ter no mínimo 65 anos de idade.
//- Ter trabalhado no mínimo 30 anos.
//- Ter no mínimo 60 anos e ter trabalhado no mínimo 25 anos.

//Com base nas informações acima, faça um algoritmo que leia: o número
//do empregado (código), o ano de seu nascimento e o ano de seu ingresso
//na empresa. O programa deverá escrever a idade e o tempo de trabalho
//do empregado e a mensagem 'Requerer aposentadoria' ou 'Não requerer'.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calculo para saber se o funcionario pode se aposentar ==========\n");

rl.question("Digite o código do empregado: ", function(a){
    rl.question("Digite o ano de nascimento: ", function(b){
        rl.question("Digite o ano em que ingressou na empresa: ", function(c){
            rl.question("Digite o ano Atual: ", function(d){
                let cod = parseInt(a);
                let anoNasc = parseInt(b);
                let anoIngresso = parseInt(c);
                let anoAtual = parseInt(d);

                let idade = anoAtual - anoNasc;
                let trabalho = anoAtual - anoIngresso;

                console.log("\nCódigo do empregado:", cod);
                console.log("Idade:", idade,"anos");
                console.log("Tempo de trabalho:", trabalho,"anos");

                //IF Ternário
                (idade >= 60 && trabalho >= 25)
                ? console.log("\nRequerer Aposentadoria.\n")
                : (idade >= 60 && trabalho >= 30)
                    ? console.log("\nRequerer Aposentadoria.\n")
                    : console.log("\nNão requerer Aposentadoria.\n")
                
                rl.close();
            });
        });
    });
});