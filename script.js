
// ======== FORMULÁRIO DE CONTATO ========

// Seleciona o formulário da página
const form = document.querySelector("form");

// Adiciona um evento quando o usuário clicar em "Enviar"
form.addEventListener("submit", function(event) {
    event.preventDefault(); // impede o envio real

    // Captura os valores digitados
    const nome = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const mensagem = form.querySelector('textarea').value;

    // Simula envio (poderíamos futuramente conectar com o Gmail ou servidor)
    alert(`🙏 Obrigado, ${nome}!\nSua mensagem foi enviada com sucesso.\n\nEntraremos em contato pelo e-mail: ${email}`);

    // Limpa os campos
    form.reset();
});

// ======== BOTÕES DE DOAÇÃO ========
// Apenas para mostrar que os botões funcionam
const botoes = document.querySelectorAll("button");

botoes.forEach(botao => {
    botao.addEventListener("mouseover", () => {
        botao.style.transform = "scale(1.05)";
    });
    botao.addEventListener("mouseout", () => {
        botao.style.transform = "scale(1)";
    });
});

// ======== EFEITO SUAVE DE ROLAGEM ========
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});
