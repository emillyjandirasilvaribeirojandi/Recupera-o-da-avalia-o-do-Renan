const { act } = require("react")

const escolha = Number(prompt('Digite 1,2,3,4 ou 5'))

// tendeu? ?

if(escolha == 1) {
    // Peça uma temperatura em graus Celsius e converta para Fahrenheit usando a fórmula: F = (9 * C + 160) / 5.
    
    const celcius = Number(prompt("digite um celcius"))
    const fah = (9 * celcius  + 160) / 5.
    alert('o resultado é: ' + fah)


} else if(escolha == 2) {
    //  Peça dois números e diga qual é o maior
     for ( let i = 2; i <=10; i++)
        alert(numero *i) // 2 = 10
for (let i = 4; i <=10; i++)
     alert( numero *i) // 4 = 10 
    // 2 variaveis
    // 2 prompt
      const numero = Number(prompt("digite um numero"))
    
    // estrutura de condição - if else
} else if(escolha == 3) {
   // Peça o peso de 5 pessoas e calcule a média dos pesos. (Utilize estrutura de repetição)
   // 2 variaveis
   // 1 estrutura de repetição - for ( 1 <= 5 )
     
 }
 

 
 else if(escolha == 4) {
    // Peça três números e diga qual é o menor
    // 3 variaveis
    // 3 prompts
    // if, else if, else
} else if(escolha == 5) {
    //Peça a quantidade de termos da sequência de Fibonacci e imprima até esse termo.
}