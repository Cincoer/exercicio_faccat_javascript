//FACCAT - Questão 38

//Faça um algoritmo para ler um número que é um código de usuário. Caso
//este código seja diferente de um código armazenado internamente no
//algoritmo (igual a 1234) deve ser apresentada a mensagem '
//Usuário inválido!'. Caso o Código seja correto, deve ser lido outro
//valor que é a senha. Se esta senha estiver incorreta (a certa é 9999)
//deve ser mostrada a mensagem 'senha incorreta'. Caso a senha esteja
//correta, deve ser mostrada a mensagem 'Acesso permitido'.

const readline = require('readline');
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// título ou enunciado
console.log("\n========== Simulado de Login ==========\n");

rl.question("Digite seu código de usuário: ", function (a){
    let usuário = parseInt(a);
    if(usuário !== 1234){
        console.log("\nUsuário inválido!\n");
        rl.close();
    }else{
        rl.question("Digite sua senha: ", function(b){
            let senha = parseInt(b);
            if(senha !== 9999){
                console.log("\nSenha Incorreta.\n");
            }else{
                console.log("\nAcesso Permitido.\n");
            }
            rl.close();
        });
    }
});