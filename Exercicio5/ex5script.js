// 5) Soma, quantidade e média:

let numero; // guarda o numero digitado
let soma = 0; // guarda a soma
let quantidade = 0; // conta os numeros

do { // executa o programa
    numero = Number(prompt("Digite um número")); // pede um número

    soma = soma + numero; // soma os valores
    quantidade++; // aumenta quantidade

} while (numero != 0); // para quando digitar 0

quantidade = quantidade - 1; // remove o zero da contagem

let media = soma / quantidade; // calcula média

alert("Quantidade: " + quantidade); // mostra quantidade
alert("Soma: " + soma); // mostra soma
alert("Média: " + media); // mostra média