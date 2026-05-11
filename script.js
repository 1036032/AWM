// --- VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO ---
const form = document.getElementById('form-contato');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    // Capturando os valores dos campos
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação Simples: Verifica se os campos estão vazios
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos do formulário.");
        return;
    }

    // Validação de Formato de E-mail (RegEx)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    // Simulação de Envio Sucesso (Limpando campos e avisando o usuário)
    alert("Mensagem enviada com sucesso! (Simulação)");
    form.reset(); 
});

// --- FUNCIONALIDADE EXTRA: ALTERNAR TEMA (CLARO/ESCURO) ---
const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no elemento body
    document.body.classList.toggle('dark-mode');
});
