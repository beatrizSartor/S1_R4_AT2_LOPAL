let par;
par = Number(prompt("Escreva algum número inteiro"));

if (isNaN(par)) {
    alert("Você não digitou um número!");
}
else {
    if (par % 2 == 0) {
        alert("O número digitado é par")
    }
    else {
        alert("O número digitado é impar")
    }
}