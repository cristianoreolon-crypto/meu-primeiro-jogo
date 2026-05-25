let score = 0;
const scoreDisplay = document.getElementById('score');
const clickBtn = document.getElementById('click-btn');

// Função que roda toda vez que o botão é clicado
clickBtn.addEventListener('click', () => {
    score++; // Aumenta a pontuação em 1
    scoreDisplay.textContent = score; // Atualiza a tela
});
