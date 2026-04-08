const cotacaoDolar = 5.10;
const cotacaoEuro = 5.95;
const cotacaoLibra = 6.84;

function converterValor() {
    const campo = document.getElementById("moedaField");
    const valorEmReais = parseFloat(campo.value);

    if (isNaN(valorEmReais) || valorEmReais <= 0) {
        alert("Por favor, digite um número válido maior que zero.");
        return;
    }

    const select = document.getElementById("selecaoMoedas");
    const moedaSelecionada = select.value;
    let novoValor = 0;
    let simbolo = "";

    switch (moedaSelecionada) {
        case "Dolar":
            novoValor = valorEmReais * cotacaoDolar;
            simbolo = "US$ ";
            break;
        case "Euro":
            novoValor = valorEmReais * cotacaoEuro;
            simbolo = "€ ";
            break;
        case "Libra":
            novoValor = valorEmReais * cotacaoLibra;
            simbolo = "£ ";
            break;
        default:
            alert("Selecione uma moeda válida");
            return;
    }

    const pResultado = document.getElementById("pResultado");

    pResultado.innerText = simbolo + novoValor.toFixed(2);
}

function mudarlabelMoedaEscolhida() {
    const select = document.getElementById("selecaoMoedas");

    const spanMoeda = document.getElementById("spanMoedaEscolhida");

    spanMoeda.innerText = select.options[select.selectedIndex].text;
}

window.onload = mudarlabelMoedaEscolhida;