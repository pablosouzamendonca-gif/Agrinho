/* ==========================================
   AGRINHO - JAVASCRIPT INTERATIVIDADE
   ========================================== */

// ========== MENU MOBILE ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
    });
});

// ========== SCROLL SUAVE ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== BOTÃO SAIBA MAIS ==========
const botoesAcao = document.querySelectorAll('.btn-primary');
botoesAcao.forEach(btn => {
    btn.addEventListener('click', function() {
        const sobre = document.querySelector('#sobre');
        if (sobre && this.textContent.includes('Saiba')) {
            sobre.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== FORMULÁRIO DE CONTATO ==========
const contatoForm = document.querySelector('.contato-form');

if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const mensagem = this.querySelector('textarea').value;
        
        if (nome && email && mensagem) {
            const botao = this.querySelector('button');
            const textoOriginal = botao.textContent;
            
            botao.textContent = '✓ Mensagem enviada!';
            botao.style.background = '#7cb342';
            
            this.reset();
            
            setTimeout(() => {
                botao.textContent = textoOriginal;
                botao.style.background = '';
            }, 3000);
        } else {
            alert('Por favor, preencha todos os campos!');
        }
    });
}

console.log('✅ Website Agrinho carregado com sucesso!');
