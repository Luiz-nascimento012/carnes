var numero = document.querySelector("#inum")
var mostrar = document.querySelector("#ipeep")

numero.addEventListener("keydown", (e)=> {
    if(e.key === "Enter") {
        var valor = Number(numero.value)
        mostrar.innerHTML = ""
        for(let c = 1; c <= 10; c++) {
            var item = document.createElement('option')
            item.textContent = `${valor} X ${c} = ${valor * c}`
            mostrar.appendChild(item)
        }
    }
})


/* var listadosssss = []
var soma = 0

var pedir

for(let c = 0; c < 5; c++) {
    pedir = Number(prompt("digite um número:"))
    listadosssss.push(pedir)
    var soma = soma + pedir
}

var media = soma / listadosssss.length

var final = window.alert(`o resultado é de: ${soma} e a média de: ${media}`) */
/* 
var conta = 10

while(conta >= 0) {
    console.log(conta)
    conta --
}

window.alert("a contagem acabou, obrigado.") */

