const dados = [ 
    [1,2,3],
    [1,2,3],
    [1,2,3],
]
let entrada = prompt("Digite um número: ");
let meuArray = entrada.split(","); 

console.log(meuArray);

function somar(a){
    return a + a + a
}
console.log(somar(1,2,3));

function multiplicar(a,b,c){
    return a * b * c
}
console.log(multiplicar(1,2,3));