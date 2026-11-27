// ======================================
// CRONÔMETRO
// ======================================

const dataFinal = new Date("2026-11-27T17:00:00").getTime();

const timer = setInterval(function () {
    const distancia = dataFinal - new Date().getTime();

    if (distancia <= 0) {
        clearInterval(timer);
        document.querySelector(".cronometro").innerHTML =
            "<h2>LEILÃO ENCERRADO!</h2>";
        return;
    }

    document.getElementById("dias").innerText =
        String(Math.floor(distancia / 86400000)).padStart(2, "0");

    document.getElementById("horas").innerText =
        String(Math.floor((distancia % 86400000) / 3600000)).padStart(2, "0");

    document.getElementById("minutos").innerText =
        String(Math.floor((distancia % 3600000) / 60000)).padStart(2, "0");

    document.getElementById("segundos").innerText =
        String(Math.floor((distancia % 60000) / 1000)).padStart(2, "0");

}, 1000);


// ======================================
// SISTEMA DE LANCES
// ======================================

const incremento = 500;

const campoLance = document.getElementById("lance");
const botaoLance = document.getElementById("enviar-lance");
const valorAtual = document.getElementById("maior-lance");
const mensagem = document.getElementById("mensagem-lance");
const historico = document.getElementById("historico-lances");

function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// Recupera os lances pagos anteriormente
let lancesPagos = JSON.parse(
    sessionStorage.getItem("lancesPagos") || "[]"
);

let maiorLance = 72500;

let lancesRegistrados = [72500, 72000, 71500, 71000];


// Atualiza o histórico e o maior lance
function atualizarPagina() {

    historico.innerHTML = "";

    maiorLance = 72500;
    lancesRegistrados = [72500, 72000, 71500, 71000];

    lancesPagos.forEach(function (lance) {

        const valor = Number(lance.valor);

        if (valor > maiorLance) {
            maiorLance = valor;
        }

        lancesRegistrados.push(valor);

        const novoLance = document.createElement("div");
        novoLance.className = "historico";

        const valorStrong = document.createElement("strong");
        valorStrong.innerText = formatarValor(valor);

        const horarioSpan = document.createElement("span");
        horarioSpan.innerText = lance.data;

        const nome = document.createElement("p");
        nome.innerText = lance.nome;

        novoLance.append(valorStrong, horarioSpan, nome);

        historico.prepend(novoLance);

    });

    valorAtual.innerText = formatarValor(maiorLance);
}


// Confere se acabou de voltar de um pagamento
const lanceConfirmado = sessionStorage.getItem("lanceConfirmado");

if (lanceConfirmado) {

    const dados = JSON.parse(lanceConfirmado);

    const valor = Number(dados.valor);

    if (Number.isFinite(valor) && valor > maiorLance) {

        const novoLance = {
            valor: valor,
            nome: "Carlos Silva",
            pagamento: dados.pagamento,
            data: dados.data || new Date().toLocaleString("pt-BR")
        };

        lancesPagos.push(novoLance);

        sessionStorage.setItem(
            "lancesPagos",
            JSON.stringify(lancesPagos)
        );

    }

    sessionStorage.removeItem("lanceConfirmado");
}

atualizarPagina();


// ======================================
// BOTÃO ENVIAR LANCE
// ======================================

botaoLance.addEventListener("click", function () {

    const valor = Number(campoLance.value);

    if (!Number.isFinite(valor) || valor <= 0) {
        mensagem.innerText = "Digite um valor válido!";
        mensagem.className = "erro";
        return;
    }

    if (valor < maiorLance + incremento) {
        mensagem.innerText =
            "Seu lance precisa ser de pelo menos " +
            formatarValor(maiorLance + incremento);

        mensagem.className = "erro";
        return;
    }

    // Guarda o valor para a página de pagamento
    sessionStorage.setItem("lancePendente", valor);

    // Guarda o endereço desta página
    sessionStorage.setItem("paginaLeilao", window.location.pathname);

    // Abre o pagamento
    window.location.href = "pagamento.html";

});