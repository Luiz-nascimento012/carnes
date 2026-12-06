/* var numero = document.querySelector("#inum")
        
numero.addEventListener("keydown", (e) => {
    var valor = Number(numero.value)
    var mostra = document.querySelector(".res")
    if(e.key === "Enter") {
        if(valor % 2 == 0) {
            mostra.innerHTML = `<p>o número ${valor} é par`
        } else {
            mostra.innerHTML = `<p>o número ${valor} é impar`
        }
    }
}) */

/* var numero = document.querySelector("#inum")
var numero2 = document.querySelector("#inum2")
var bota = document.querySelector("button")
bota.addEventListener("click", ()=> {
    var mostra = document.querySelector(".res")
    var valor = Number(numero.value)
    var valor2 = Number(numero2.value)

    if(valor > valor2) {
        mostra.innerHTML = `${valor} é maior que ${valor2}`
    } else if( valor < valor2) {
        mostra.innerHTML = `${valor} é menor que ${valor2}`
    } else {
        mostra.innerHTML = `os números são iguais`
    }
}) */

/* var numero = document.querySelector("#inum")
var bota = document.querySelector("button")
bota.addEventListener("click", ()=> {
    var mostra = document.querySelector(".res")
    var valor = Number(numero.value)
    if(valor < 0) {
        mostra.innerHTML = "número negativo, tente com outro número"
        return
    } else if ( valor <= 100) {
        mostra.innerHTML = `O produto custa R$${valor}, abaixo do ideal, logo sem desconto.`
    } else if (valor > 100 && valor < 200) {
        mostra.innerHTML = `o produto custa R$${valor}, desconto de 10% aplicado. valor com desconto: R$${valor - valor * 0.1}`
    } else {
        mostra.innerHTML = `O produto custa R$${valor} e entra no segundo desconto, desconto de 15% aplicado. Valor com desconto: R$${valor - valor * 0.15}`
    }
}) */

