let restante = 30;
let timer;

function atualizarCronometro() {

    document.getElementById("dias").innerText = "00";
    document.getElementById("horas").innerText = "00";
    document.getElementById("minutos").innerText = "00";

    document.getElementById("segundos").innerText =
        String(restante).padStart(2, "0");

    if (restante <= 0) {

        clearInterval(timer);

        document.getElementById("tela-vitoria").style.display = "flex";

        return;
    }

    restante--;
}

atualizarCronometro();

timer = setInterval(atualizarCronometro, 1000);


document.getElementById("fechar-vitoria").addEventListener("click", function () {

    document.getElementById("tela-vitoria").style.display = "none";

});


document.getElementById("ver-detalhes").addEventListener("click", function () {

    document.getElementById("tela-vitoria").style.display = "none";

    document.getElementById("historico-lances").scrollIntoView({
        behavior: "smooth"
    });

});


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