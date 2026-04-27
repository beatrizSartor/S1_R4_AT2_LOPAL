let compra 
let desconto 
let valor 
let cashback
compra=Number(prompt("Digite o valor da compra;"))
if(isNaN(compra))
    print("inválido");
else
    if(compra>=150){
        desconto=(compra*0.02)
        alert("O valor total foi R$ ${compra} , com desconto de R$ ${desconto} de desconto.")
}
else{
    cashback=compra*0.02
    alert("O valor total foi de R${compra} e você ganhou R$ ${cashback} de cashback.")
}
