/* ==========================================================
   CONTATO.JS
   Validação do formulário - Café com Açúcar
========================================================== */

const formContato = document.getElementById("form-contato");

if (formContato) {
    formContato.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome");
        const email = document.getElementById("email");
        const assunto = document.getElementById("assunto");
        const mensagem = document.getElementById("mensagem");
        const sucesso = document.getElementById("mensagem-sucesso");

        let valido = true;

        limparErros();
        sucesso.style.display = "none";

        if (nome.value.trim().length < 3) {
            mostrarErro("erro-nome", "Digite um nome com pelo menos 3 caracteres.");
            valido = false;
        }

        if (!validarEmail(email.value.trim())) {
            mostrarErro("erro-email", "Digite um e-mail válido.");
            valido = false;
        }

        if (assunto.value.trim().length < 3) {
            mostrarErro("erro-assunto", "Digite um assunto com pelo menos 3 caracteres.");
            valido = false;
        }

        if (mensagem.value.trim().length < 10) {
            mostrarErro("erro-mensagem", "Digite uma mensagem com pelo menos 10 caracteres.");
            valido = false;
        }

        if (valido) {
            sucesso.style.display = "block";
            formContato.reset();
        }
    });
}

function mostrarErro(id, mensagem) {
    document.getElementById(id).textContent = mensagem;
}

function limparErros() {
    const erros = document.querySelectorAll(".erro");

    erros.forEach(erro => {
        erro.textContent = "";
    });
}

function validarEmail(email) {
    const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padrao.test(email);
}