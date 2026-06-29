document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const inputsSenha = document.querySelectorAll("input[type='password']");
    const iconeMenu = document.getElementById("bars");
    const menuLinks = document.querySelector(".nav-links");

    // --- NOVO: LÓGICA DO MODAL ---
    const userBtn = document.getElementById("user-btn");
    const modalOverlay = document.getElementById("modal-overlay");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const loginModalBtn = document.querySelector(".btn-login-modal");

    // Função para abrir o modal
    const openModal = () => {
        modalOverlay.classList.add("open");
        document.body.style.overflow = "hidden"; // Impede o scroll do fundo
    };

    // Função para fechar o modal
    const closeModal = () => {
        modalOverlay.classList.remove("open");
        document.body.style.overflow = ""; // Restaura o scroll
    };

    // Ouvintes de evento para abrir/fechar
    userBtn.addEventListener("click", openModal);
    closeModalBtn.addEventListener("click", closeModal);

    // Fechar ao clicar fora do conteúdo do modal
    modalOverlay.addEventListener("click", (evento) => {
        if (evento.target === modalOverlay) {
            closeModal();
        }
    });

    // Fechar com a tecla 'Esc'
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && modalOverlay.classList.contains("open")) {
            closeModal();
        }
    });

    // Ação do botão de login dentro do modal
    loginModalBtn.addEventListener("click", () => {
        alert("Redirecionando para a página de login...");
        closeModal();
    });
    // ----------------------------

    // Lógica 1: Validação de Senhas no Envio
    form.addEventListener("submit", (evento) => {
        // Impede a página de recarregar imediatamente
        evento.preventDefault(); 

        const senha = inputsSenha[0].value;
        const confirmacao = inputsSenha[1].value;

        // Verifica se os campos batem
        if (senha !== confirmacao) {
            alert("Atenção: As senhas não coincidem. Digite novamente.");
            return;
        }

        // Se estiver tudo certo, simula o sucesso
        alert("Cadastro validado com sucesso! Os dados estão prontos para envio.");
        
        // Limpa o formulário (opcional)
        form.reset();
    });

    // Lógica 2: Interação do botão Mobile (Abre e fecha o menu)
    iconeMenu.addEventListener("click", () => {
        // A função toggle adiciona a classe se ela não existir, e remove se ela já existir
        menuLinks.classList.toggle("ativo");
    });
});

// Aguarda o carregamento completo do DOM (HTML) antes de executar os scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CONTROLE DO MENU MOBILE (HAMBÚRGUER) ---
    const menuBars = document.getElementById('bars');
    const navLinks = document.querySelector('.nav-links');

    if (menuBars && navLinks) {
        menuBars.addEventListener('click', () => {
            // Alterna o estilo de display entre 'flex' (visível) e vazio (oculto pelo CSS)
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = '#03041c';
                navLinks.style.padding = '20px 0';
                navLinks.style.alignItems = 'center';
                navLinks.style.zIndex = '999';
            }
        });
    }

    // --- 2. VALIDAÇÃO E SIMULAÇÃO DE LOGIN ---
    const loginForm = document.querySelector('form');
    const feedbackBox = document.getElementById('feedback-box');

    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            // Evita que a página recarregue ao enviar o formulário
            event.preventDefault();

            // Captura os valores digitados
            const idValue = document.getElementById('id-field').value.trim();
            const passwordValue = document.getElementById('password-field').value.trim();

            // Estilos básicos para a caixa de feedback
            feedbackBox.style.marginTop = '15px';
            feedbackBox.style.marginBottom = '15px';
            feedbackBox.style.fontWeight = 'bold';
            feedbackBox.style.textAlign = 'center';

            // Simulação de validação
            if (idValue === '' || passwordValue === '') {
                feedbackBox.textContent = 'Por favor, preencha o ID e a Senha.';
                feedbackBox.style.color = 'red';
            } else {
                feedbackBox.textContent = 'Acessando sistema...';
                feedbackBox.style.color = '#0112a0';
                
                // Simula um atraso de requisição (ex: chamando uma API)
                setTimeout(() => {
                    // Aqui você colocaria o redirecionamento real: window.location.href = 'painel.html';
                    alert(`Login simulado com sucesso para o ID: ${idValue}`);
                    feedbackBox.textContent = '';
                }, 1000);
            }
        });
    }

    // --- 3. BOTÃO DE CRIAR CONTA ---
    const btnCriar = document.getElementById('btn-criar');

    if (btnCriar) {
        btnCriar.addEventListener('click', () => {
            // Ação ao clicar em criar conta
            alert('Redirecionando para a tela de Cadastro...');
            // window.location.href = 'cadastro.html'; // Descomente e altere para o link real
        });
    }
});