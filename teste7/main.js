var valores = document.querySelector("#Inum")
var bota = document.querySelector("#eventuar")
var corpo = document.body
var dinheiro = 1000
var etapa = "menu" // Controla o que o input está fazendo no momento

bota.addEventListener("click", banquinho)

function banquinho() {
    var escreve = document.querySelector(".escrever")
    var valor = Number(valores.value)
    valores.value = "" // Limpa o campo após clicar

    // Se o usuário já escolheu sacar, o próximo número digitado é o valor do saque
    if (etapa === "sacar") {
        if (valor > dinheiro || valor <= 0 || isNaN(valor)) {
            window.alert("Valor inválido ou acima do saldo, tente novamente.")
        } else {
            dinheiro -= valor
            escreve.innerHTML = `Saque de R$${valor.toFixed(2)} realizado! Saldo atual: <strong>R$${dinheiro.toFixed(2)}</strong><br>1- Menu | 0- Encerrar`
            etapa = "menu"
        }
        return
    }

    // Se o usuário já escolheu depositar
    if (etapa === "depositar") {
        if (valor <= 0 || isNaN(valor)) {
            window.alert("Digite um valor válido para depósito.")
        } else {
            dinheiro += valor
            escreve.innerHTML = `Depósito de R$${valor.toFixed(2)} realizado! Saldo atual: <strong>R$${dinheiro.toFixed(2)}</strong><br>1- Menu | 0- Encerrar`
            etapa = "menu"
        }
        return
    }

    // Menu principal (etapa === "menu")
    switch (valor) {
        case 0:
            corpo.style.display = "none"
            console.log("Encerrado.")
            break
        case 1:
            escreve.innerHTML = `Você tem exatos <strong>R$${dinheiro.toFixed(2)}</strong> para uso. Você deseja: <br> 2- sacar dinheiro <br> 3- depositar dinheiro <br> 0- encerrar`
            break
        case 2:
            escreve.innerHTML = `Digite o quanto você gostaria de sacar abaixo: <br> Valor atual: <strong>R$${dinheiro.toFixed(2)}</strong>`
            etapa = "sacar"
            break
        case 3:
            escreve.innerHTML = `Digite o quanto você gostaria de depositar abaixo: <br> Valor atual: <strong>R$${dinheiro.toFixed(2)}</strong>`
            etapa = "depositar"
            break
        default:
            window.alert("Opção inválida! Digite 0, 1, 2 ou 3.")
    }
}
