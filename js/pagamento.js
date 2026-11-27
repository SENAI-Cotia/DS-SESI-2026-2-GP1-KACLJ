// ======================================
// CARREGAR O VALOR DO LANCE
// ======================================

const valorSalvo = sessionStorage.getItem("lancePendente");

const valorArremate = document.getElementById("valor-arremate");
const totalPagar = document.getElementById("total-pagar");

const mensagem = document.getElementById("mensagem");

const botaoConfirmar = document.getElementById("confirmar-pagamento");
const botaoVoltar = document.getElementById("voltar-leilao");


function formatarValor(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// Verifica se existe um lance pendente

if (valorSalvo === null || !Number.isFinite(Number(valorSalvo)) || Number(valorSalvo) <= 0) {

    valorArremate.innerText = "Nenhum lance encontrado";
    totalPagar.innerText = "R$ 0,00";

    botaoConfirmar.disabled = true;

} else {

    valorArremate.innerText = formatarValor(Number(valorSalvo));
    totalPagar.innerText = formatarValor(Number(valorSalvo));

}


// ======================================
// CONFIRMAR PAGAMENTO
// ======================================

botaoConfirmar.addEventListener("click", function () {

    if (valorSalvo === null || !Number.isFinite(Number(valorSalvo)) || Number(valorSalvo) <= 0) {
        mensagem.innerText = "Não existe um lance válido para confirmar.";
        mensagem.className = "erro";
        return;
    }

    const selecionado = document.querySelector(
        'input[name="pagamento"]:checked'
    );

    if (!selecionado) {

        mensagem.innerText = "Selecione uma forma de pagamento!";
        mensagem.className = "erro";

        return;
    }

    const formaPagamento = selecionado.value;

    // Simulação de pagamento aprovado

    mensagem.innerText =
        "Pagamento simulado com sucesso! Voltando ao leilão...";

    mensagem.className = "sucesso";

    // Guarda os dados para atualizar o histórico
    const dadosConfirmados = {
        valor: Number(valorSalvo),
        nome: "Carlos Silva",
        pagamento: formaPagamento,
        data: new Date().toLocaleString("pt-BR")
      };

         // Envia os dados para a página do leilão
         sessionStorage.setItem(
        "lanceConfirmado",
        JSON.stringify(dadosConfirmados)
    );
    console.log("Lance confirmado:", dadosConfirmados);
    

    // Remove o lance que estava pendente
    sessionStorage.removeItem("lancePendente");

    botaoConfirmar.disabled = true;

    // Volta para a página do leilão
    setTimeout(function () {

        const paginaLeilao = sessionStorage.getItem("paginaLeilao");

        if (paginaLeilao) {
            window.location.href = paginaLeilao;
        } else {
            window.history.back();
        }

    }, 1500);

});


// ======================================
// BOTÃO VOLTAR
// ======================================

botaoVoltar.addEventListener("click", function () {

    const paginaLeilao = sessionStorage.getItem("paginaLeilao");

    if (paginaLeilao) {
        window.location.href = paginaLeilao;
    } else {
        window.history.back();
    }

});