/* var num = document.querySelector("#inum")
var num2 = document.querySelector("#inum2")
var bota = document.querySelector("button")
var mostra = document.querySelector(".res")

bota.addEventListener("click", somando)
function somando() {
    var valor1 = Number(num.value)
    var valor2 = Number(num2.value)
    if(num.value.length == 0 || num2.value.length == 0) {
        return window.alert("por favor, digite algo")
    } else {
        return valor1 + valor2
    }
}

/* bota.addEventListener("click", ConverterTemperatura)
function ConverterTemperatura() {
    var grau = Number(num.value)
    if(num.value.length == 0) {
    return window.alert("por favor, digite algo.")
    } else if(grau < -273.15) {
        return window.alert("não é possível chegar nessa temperatura, por favor tente novamente com valores que respeitem a termodinâmica.")
    } else {
        var conversor = grau * 9 / 5 + 32
        mostra.innerHTML = (`<p>${grau} graus celsius equivalem a ${conversor} graus fahrenheit.`)
        console.log(conversor)

    }
} */

/* bota.addEventListener("click", Verificadas)

function Verificadas() {
    var  numero = Number(num.value)
    if(num.value.length == 0) {
        return window.alert("por favor, digite algo.")
    } else if(numero > 0) {
        mostra.innerHTML = "<p>positivo</p>"
    } else if(numero < 0) {
        mostra.innerHTML = "<p>negativo</p>"
    } else {
        mostra.innerHTML = "<p>o número é zero '-'</p>"
    }
} */


/* function somar(a, b, c) {
    return a + b + c
}

var resultado = somar(10, 12, 15)
console.log(resultado)
 */

/* let numeros = [1, 12, 3, 6, 18, 7, 4, 24]
let pares = []
let impares = []

for(pos in numeros) {
    if(numeros[pos] % 2 ==0) {
        pares.push(numeros[pos])
    } else {
        impares.push(numeros[pos]
        )
    }
}

console.log(`numeros na array: ${numeros}`)
console.log(`pares na array: ${pares}`)
console.log(`impares na array: ${impares}`)

 */



/* let valores = [2, 5, 7, 29, 111, 10]

let menor = valores[0]
let maior = valores[0]

for(let pos = 1; pos < valores.length; pos++) {
    if(valores[pos] < menor) {
        menor = valores[pos]
    } else if (valores[pos] > maior) {
        maior = valores[pos]
    }
}

console.log(`o maior valor é ${maior} e o menor é ${menor}, e a soma entre eles é de: ${maior + menor}`) */

/* let nonoms = ["Jonas", "Jailson", "yukiko", "Epaminondas", "jardel"]

nonoms.shift()
nonoms.pop()
nonoms.push("jorel")

for(let pos = 0; pos < nonoms.length; pos++) {
    console.log(`nomes atualmente no array: ${pos}, ${nonoms[pos]}`)
} */

/* let user = {
    nome: "Luiz",
    senha: 1234
}
var usu = document.querySelector("#iusu")
var pass = document.querySelector("#inum")
var bota = document.querySelector("button")

bota.addEventListener("click", ()=> {
    if(usu.value == user.nome) {
        window.alert("Sucesso!")
        console.log("usuário cadastrado")
    } else {
        return window.alert("usuario incorreto, tente de novo.")
    }
}) */


/* let user = [ "Luiz", 1234]
var usu = document.querySelector("#iusu")
var pass = document.querySelector("#inum")
var bota = document.querySelector("button")

bota.addEventListener("click", ()=> {
    if(usu.value == user[0] && pass.value == user[1]) {
        window.alert("Sucesso!")
        console.log("usuário cadastrado")
    } else {
        return window.alert("usuario incorreto, tente de novo.")
    }
}) */
/* 
 let produto = {
    nome: "berinjela",
    preco: 22,
    estoque: 2000,
    categora: "Horti-fruti",
}

var desconto = 10

produto.precoDesconto = produto.preco - produto.preco * desconto / 100

console.log(`a ${produto.nome} está com desconto! de R$${produto.preco} para: R$${produto.precoDesconto}`)
 */
/* console.log(`temos ${produto.nome} da sessão de ${produto.categora}, temos ${produto.estoque} em estoque e com o valor de R$${produto.preco} o kg.`) */ 


/* let produto = {
    nome: "berinjela",
    preco: 22,
    estoque: 2000,
    categoria: "Horti-fruti"
}

var desconto = 10

produto.precoDesconto = produto.preco - produto.preco * desconto / 100

console.log(`A ${produto.nome} está com desconto! De: R$${produto.preco} para: R$${produto.precoDesconto}`) */

var pedir = document.querySelector("#inum")
var bota = document.querySelector("button")

// Fica fora do clique para o número sorteado não mudar toda hora
var numeroAleatorio = Math.floor(Math.random() * 10) + 1;
// Fica fora do clique para não zerar a cada tentativa
var tentativas = 0;

bota.addEventListener("click", () => {
    var pedido = Number(pedir.value)
    tentativas++

    if (pedir.value.length == 0) {
        window.alert("por favor, digite algo")
    } else if(pedido != numeroAleatorio && pedido > numeroAleatorio) {
        window.alert("numero errado e maior que o número secreto, tente novamente.")
    } else if(pedido != numeroAleatorio && pedido < numeroAleatorio) {
        window.alert("numero errado e menor que o número secreto, tente novamente.")
    } else {
        window.alert(`Número ${numeroAleatorio} descoberto! precisou de ${tentativas} tentativas.`)
    }
})