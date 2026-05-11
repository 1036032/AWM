// Aguarda o carregamento do DOM para evitar erros
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formContato');

    if (form) {
        form.addEventListener('submit', function(event) {
            // Impede o envio real do formulário para processar via JS
            event.preventDefault();

            // Captura dos valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação simples de preenchimento
            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos obrigatórios.");
                return;
            }

            // Validação de formato de e-mail usando Expressão Regular (Regex)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Por favor, insira um e-mail válido.");
                return;
            }

            // Simulação de envio com sucesso - Requisito seção 5
            alert("Mensagem enviada com sucesso! (Simulação)");
            
            // Limpa o formulário após o sucesso
            form.reset();
        });
    }
});
