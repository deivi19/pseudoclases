let colombiaScore = 0;
let franceScore = 0;
let currentRound = 1;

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
    const playerName = players[playerIndex].querySelector('.player-name').textContent.substring(4); 

    // Sincronizar selección visual
    players.forEach(p => p.classList.remove('selected-kicker'));
    players[playerIndex].classList.add('selected-kicker');

    // Reset de físicas
    ball.className = 'ball';
    gk.style.transform = 'translate(0px, 0px) scale(1)';
    board.textContent = 'El jugador toma distancia...';

    setTimeout(() => {
        // Ejecución de tiro
        ball.classList.add(`shoot-${selectedTarget}`);

        // IA de Maignan
        const options = ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'];
        const gkMove = options[Math.floor(Math.random() * options.length)];

        // Animación del portero
        if (gkMove === 'top-left') gk.style.transform = 'translate(-85px, -65px) scale(1.1) rotate(-20deg)';
        else if (gkMove === 'top-right') gk.style.transform = 'translate(85px, -65px) scale(1.1) rotate(20deg)';
        else if (gkMove === 'bottom-left') gk.style.transform = 'translate(-95px, 45px) scale(1.1) rotate(-45deg)';
        else if (gkMove === 'bottom-right') gk.style.transform = 'translate(95px, 45px) scale(1.1) rotate(45deg)';
        else gk.style.transform = 'translate(0px, -5px) scale(1.1)';

        // Evaluar resultado
        setTimeout(() => {
            if (selectedTarget === gkMove) {
                board.innerHTML = `<span style="color: #ff4757; text-shadow: 0 0 10px rgba(255,71,87,0.4)">❌ ¡ATAJADA DE MAIGNAN! Le adivinó el tiro a ${playerName}.</span>`;
                if (Math.random() > 0.5) franceScore++;
            } else {
                board.innerHTML = `<span style="color: #ffa502; text-shadow: 0 0 10px rgba(255,165,0,0.4)">⚽ ¡GOOOOOOL DE COLOMBIA! ${playerName} revienta la red.</span>`;
                colombiaScore++;
                if (Math.random() > 0.4) franceScore++;
            }

            // Actualizar Marcadores
            document.getElementById('col-score').textContent = colombiaScore;
            document.getElementById('fra-score').textContent = franceScore;
            
            currentRound++;
            if(currentRound <= 5) {
                document.getElementById('round-text').textContent = `Ronda: ${currentRound}/5`;
            } else {
                document.getElementById('round-text').textContent = "Tanda Finalizada";
            }

            btn.disabled = false;
        }, 500); 

    }, 200);
});

// Listener para actualizar tarjetas al cambiar select
document.getElementById('player-select').addEventListener('change', (e) => {
    const players = document.querySelectorAll('.player-card');
    players.forEach(p => p.classList.remove('selected-kicker'));
    if (players[e.target.value]) {
        players[e.target.value].classList.add('selected-kicker');
    }
});