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