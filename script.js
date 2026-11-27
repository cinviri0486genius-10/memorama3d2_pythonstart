// Conceptos básicos de Python (6 parejas = 12 tarjetas)
const pythonPairs = [
    { id: 1, type: 'code', text: 'print("Hola")' },
    { id: 1, type: 'desc', text: 'Muestra texto en la pantalla' },
    
    { id: 2, type: 'code', text: 'input()' },
    { id: 2, type: 'desc', text: 'Pide un dato al usuario' },
    
    { id: 3, type: 'code', text: 'if x > 5:' },
    { id: 3, type: 'desc', text: 'Toma una decisión si se cumple algo' },
    
    { id: 4, type: 'code', text: 'for i in range(5):' },
    { id: 4, type: 'desc', text: 'Repite una acción 5 veces' },
    
    { id: 5, type: 'code', text: 'puntos = 10' },
    { id: 5, type: 'desc', text: 'Variable que guarda un número' },
    
    { id: 6, type: 'code', text: '# Comentario' },
    { id: 6, type: 'desc', text: 'Nota que Python ignora al ejecutar' }
];

const grid = document.getElementById('card-grid');
const movesDisplay = document.getElementById('moves');
const matchesDisplay = document.getElementById('matches');
const winMessage = document.getElementById('win-message');
const finalMovesDisplay = document.getElementById('final-moves');
const restartBtn = document.getElementById('restart-btn');
const playAgainBtn = document.getElementById('play-again-btn');

let flippedCards = [];
let lockBoard = false;
let moves = 0;
let matches = 0;

// Mezclar tarjetas (Algoritmo Fisher-Yates)
function shuffle(array) {
    const cloned = [...array];
    for (let i = cloned.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
    }
    return cloned;
}

// Iniciar o reiniciar tablero
function initGame() {
    grid.innerHTML = '';
    flippedCards = [];
    lockBoard = false;
    moves = 0;
    matches = 0;
    
    movesDisplay.textContent = moves;
    matchesDisplay.textContent = matches;
    winMessage.classList.add('hidden');

    const shuffledCards = shuffle(pythonPairs);

    shuffledCards.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="card-face card-front">
                <span>PY</span>
            </div>
            <div class="card-face card-back ${item.type}">
                ${item.text}
            </div>
        `;

        card.addEventListener('click', () => flipCard(card));
        grid.appendChild(card);
    });
}

// Girar tarjeta
function flipCard(card) {
    if (lockBoard) return;
    if (card === flippedCards[0]) return;
    if (card.classList.contains('matched')) return;

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

// Verificar si son pareja
function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.id === card2.dataset.id;

    if (isMatch) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];
        matches++;
        matchesDisplay.textContent = matches;

        if (matches === pythonPairs.length / 2) {
            setTimeout(() => {
                finalMovesDisplay.textContent = moves;
                winMessage.classList.remove('hidden');
            }, 600);
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false;
        }, 1200); // Tiempo suficiente para leer ambas tarjetas
    }
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Arrancar al cargar
initGame();
