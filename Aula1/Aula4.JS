const r1 = require('readline-sync')

let salário = r1.question ("informe seu salário")

let reajuste = salário * 0.03
let abono = 200
let salário_atual

if (salário <= 1050){
    salário_atual = reajuste + abono + salário
}
else{
    salário_atual = salário + reajuste 
}
console.log(salário_atual)