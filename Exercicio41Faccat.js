//FACCAT - Questão 41

////Faça um algoritmo para ler as 3 notas obtidas por um aluno nas
//3 verificações e a média dos exercícios que fazem parte da avaliação.
//Calcular a média de aproveitamento, usando a fórmula abaixo e escrever
//o conceito do aluno de acordo com a tabela de conceitos mais abaixo:
//Média_de_Aproveitamento = N1 + N2 *2+N3*3+ Média_dos_Exercícios / 7
//A atribuição de conceitos obedece a tabela abaixo:

// Média de Aproveitamento | Conceito |
// >= 9,0                  |    A     |
// >= 7,5 e 9,0            |    B     |
// >= 6,0 e 7,5            |    C     |
// < 6,0                   |    D     |

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Calcula a média e atribui o conceita da nota ==========\n");

rl.question("Digite a 1º nota: ", function(a){
    rl.question("Digite a 2º nota: ", function(b){
        rl.question("Digite a 3º nota: ", function(c){
            rl.question("Digite a Média dos Exercícios: ", function(d){
                let nota1 = parseFloat(a);
                let nota2 = parseFloat(b);
                let nota3 = parseFloat(c);
                let mediaAvaliacao = parseFloat(d);
                
                let media = (nota1 + nota2 * 2 + nota3 * 3 + mediaAvaliacao)/7;
                
                //IF Ternário
                let conceito = (media >= 9)
                    ? "A"
                    : (media >= 7.5)
                        ? "B"
                        : (media >= 6)
                            ? "C"
                            : "D"
                    
                console.log("\nMédia de Aproveitamento:", media.toFixed(1));
                console.log("Conceito:", conceito,"\n");
                rl.close();
            });
        });
    });
});