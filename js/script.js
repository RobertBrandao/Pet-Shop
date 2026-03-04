// ========================================
// NOVAS FUNÇÕES DO DESIGN MODERNO
// ========================================

// Menu Mobile Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
});

// FAQ Accordion
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('active');
        });
    });
});

// Função para comprar produto
function comprarProduto(nomeProduto) {
    alert('Produto: ' + nomeProduto + '\n\nObrigado pela preferencia! Em breve entraremos em contato.');
}

// Função para agendar servico - REDIRECIONA PARA PAGINA DE AGENDAMENTO
function agendarServico(nomeServico) {
    alert('Servico: ' + nomeServico + '\n\nVoce sera redirecionado para a pagina de agendamento.');
    window.location.href = 'agendamento.html';
}

// ========================================
// FUNCOES DO SISTEMA ORIGINAL
// ========================================

// Funcao principal de cadastro de pets
function cadastrarPet() {
    let nomePet = document.getElementById("nome").value;
    let especiePet = document.getElementById("especie").value;

    let opcaoSexo = document.querySelector('input[name="sexo"]:checked');
    let sexoPet = "Nao informado";

    if (opcaoSexo) {
        sexoPet = opcaoSexo.value;
    }

    let racaPet = document.getElementById("raca").value || "Nao informada";
    let idadePet = document.getElementById("idade").value || "Nao informada";
    let pesoPet = document.getElementById("peso").value || "Nao informado";
    let observacoesPet = document.getElementById("observacoes").value || "Nenhuma";

    localStorage.setItem("nomePet", nomePet);
    localStorage.setItem("especiePet", especiePet);
    localStorage.setItem("sexoPet", sexoPet);
    localStorage.setItem("racaPet", racaPet);
    localStorage.setItem("idadePet", idadePet);
    localStorage.setItem("pesoPet", pesoPet);
    localStorage.setItem("observacoesPet", observacoesPet);

    window.location.href = "comprovante.html";
}

// ========================================
// CONFIGURACAO DA PAGINA COMPROVANTE
// ========================================

if (document.getElementById("resultado")) {
    let nomePet = localStorage.getItem("nomePet") || "Nao informado";
    let especiePet = localStorage.getItem("especiePet") || "Nao informado";
    let sexoPet = localStorage.getItem("sexoPet") || "Nao informado";
    let racaPet = localStorage.getItem("racaPet") || "Nao informada";
    let idadePet = localStorage.getItem("idadePet") || "Nao informada";
    let pesoPet = localStorage.getItem("pesoPet") || "Nao informado";
    let observacoesPet = localStorage.getItem("observacoesPet") || "Nenhuma";
    
    let areaResultado = document.getElementById("resultado");
    
    areaResultado.innerHTML = `
        <div class="comprovante">
            <h3 class="titulo-comprovante">DADOS DO PET CADASTRADO</h3>
            <hr>
            <p><strong>Nome:</strong> ${nomePet}</p>
            <p><strong>Especie:</strong> ${especiePet}</p>
            <p><strong>Sexo:</strong> ${sexoPet}</p>
            <p><strong>Raca:</strong> ${racaPet}</p>
            <p><strong>Idade:</strong> ${idadePet} anos</p>
            <p><strong>Peso:</strong> ${pesoPet} kg</p>
            <p><strong>Observacoes:</strong> ${observacoesPet}</p>
            <button onclick="window.print()" class="botao-imprimir">Imprimir Comprovante</button>
        </div>
    `;
}

// ========================================
// VALIDACAO DO FORMULARIO DE CONTATO
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Retornaremos em breve.');
            contactForm.reset();
        });
    }
});

