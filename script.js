
// script.js

// Função para o botão do Hero
function saibaMais() {
    window.scrollTo({
        top: document.getElementById('pilares').offsetTop - 70,
        behavior: 'smooth'
    });
}

// Manipulação do formulário
document.getElementById('agroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Obrigado pelo contato! Nossa equipe de sustentabilidade retornará em breve.');
    this.reset();
});

// Efeito de mudar o fundo do header ao rolar
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#1b3d17';
    } else {
        header.style.background = '#2d5a27';
    }
});