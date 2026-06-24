document.getElementById('shoot-btn').addEventListener('click', () => {
    const playerSelect = document.getElementById('player-select');
    const targetSelect = document.getElementById('target-select');
    const ball = document.getElementById('game-ball');
    const gk = document.getElementById('goalkeeper');
    const board = document.getElementById('message-board');
    const players = document.querySelectorAll('.player-card');
    const btn = document.getElementById('shoot-btn');

    btn.disabled = true;

    const playerIndex = parseInt(playerSelect.value);
    const selectedTarget = targetSelect.value;
    const playerName = players[playerIndex].querySelector('.player-name').textContent.substring(3); // Quita el número del nombre

    // Pseudoclase CSS Activa
    players.forEach(p => p.classList.remove('selected-kicker'));
    players[playerIndex].classList.add('selected-kicker');

    // Resetear físicas
    ball.className = 'ball';
    gk.style.transform = 'translateY(0px) scale(1)';
    board.textContent = '';

    setTimeout(() => {
        // Disparo
        ball.classList.add(`shoot-${selectedTarget}`);

        // IA de Maignan (Arquero)
        const options = ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'];
        const gkMove = options[Math.floor(Math.random() * options.length)];

        // Animación de vuelo del arquero
        if (gkMove.includes('top-left')) gk.style.transform = 'translate(-30px, -110px) scale(1.1)';
        else if (gkMove.includes('top-right')) gk.style.transform = 'translate(30px, -110px) scale(1.1)';
        else if (gkMove.includes('bottom-left')) gk.style.transform = 'translate(-30px, 110px) scale(1.1) rotate(-15deg)';
        else if (gkMove.includes('bottom-right')) gk.style.transform = 'translate(30px, 110px) scale(1.1) rotate(15deg)';
        else gk.style.transform = 'translate(10px, -10px) scale(1.1)';

        // Decisión del VAR
        setTimeout(() => {
            if (selectedTarget === gkMove) {
                board.innerHTML = `<span style="color: #e74c3c;">❌ ¡QUÉ ATAJADA DE MAIGNAN! Le adivinó la intención a ${playerName}.</span>`;
            } else {
                board.innerHTML = `<span style="color: #f1c40f;">⚽ ¡GOOOOOOL DE COLOMBIA! ${playerName} define con una frialdad absoluta.</span>`;
            }
            btn.disabled = false;
        }, 500); 

    }, 150);
});

// Sincronizar UI al cambiar selección
document.getElementById('player-select').addEventListener('change', (e) => {
    const players = document.querySelectorAll('.player-card');
    players.forEach(p => p.classList.remove('selected-kicker'));
    players[e.target.value].classList.add('selected-kicker');
});

// Init
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.player-card')[0].classList.add('selected-kicker');
});