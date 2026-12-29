const entrar = document.getElementById("entrar");
const criarConta = document.getElementById("criarconta");
const switchButton = document.getElementById("form-switch-button");
const switchText = document.getElementById("form-switch-text");
const titulo = document.getElementById("form-title");
const descricao = document.getElementById("form-description");
const authLabel = document.querySelector(".auth-label");

let mostrarCriarConta = false;

function atualizarFormulario() {
    entrar.hidden = mostrarCriarConta;
    criarConta.hidden = !mostrarCriarConta;

    titulo.textContent = mostrarCriarConta
        ? "Crie a sua conta da Ninga"
        : "Faça login na sua conta da Ninga";

    descricao.textContent = mostrarCriarConta
        ? "Preencha os dados abaixo"
        : "Insira os seus dados abaixo";

    authLabel.textContent = mostrarCriarConta
        ? "Novo registo"
        : "Área de acesso";

    switchText.textContent = mostrarCriarConta
        ? "Já possui uma conta?"
        : "Não tem uma conta?";

    switchButton.textContent = mostrarCriarConta
        ? "Entrar"
        : "Criar Conta";

    document.title = mostrarCriarConta
        ? "Grupo Ninga | Criar Conta"
        : "Grupo Ninga | Entrar";
}

switchButton.addEventListener("click", function () {
    mostrarCriarConta = !mostrarCriarConta;
    atualizarFormulario();
});

entrar.addEventListener("submit", event => event.preventDefault());
criarConta.addEventListener("submit", event => event.preventDefault());

atualizarFormulario();