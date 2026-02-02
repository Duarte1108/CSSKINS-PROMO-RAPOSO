// Exemplo simples: animação de destaque no código
const highlight = document.querySelectorAll('.highlight');

highlight.forEach(el => {
  setInterval(() => {
    el.style.color = el.style.color === '#ff4500' ? '#ffd700' : '#ff4500';
  }, 800);
});
