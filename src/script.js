const playerSelection = document.getElementById('player-selection');
const cells = document.querySelectorAll('[data-cell-index]');
const resetButton = document.getElementById('reset-button');
const checkResultButton = document.getElementById('check-result-button');

let currentPlayer = null;
let botPlayer = null;
const cellClickHandlers = new Map();

playerSelection.addEventListener('click', (e) => {
    if (e.target.id === 'select-x') {
        currentPlayer = 'X';
        botPlayer = 'O';
    } else if (e.target.id === 'select-o') {
        currentPlayer = 'O';
        botPlayer = 'X';
    }

    if (currentPlayer) {
        playerSelection.style.display = 'none';
    }
});

cells.forEach((cell) => {
    const handleCellClick = () => {
        if (cell.textContent !== '' || !currentPlayer) {
            return;
        }

        cell.textContent = currentPlayer;
        cell.removeEventListener('click', handleCellClick);

        botMove();
    };

    cellClickHandlers.set(cell, handleCellClick);
    cell.addEventListener('click', handleCellClick);
});

checkResultButton.addEventListener('click', () => {
    const result = checkWin(currentPlayer, botPlayer);
    if (result === 'win') {
        alert(`${currentPlayer} ganhou!`);
        } else if (result === 'lose') {
            alert(`${botPlayer} ganhou!`);
        } else {
            alert("É um empate!");
        }
    });


checkWin = (player, bot) => {
    const winningCombinations = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]]

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (cells[a].textContent === player && cells[b].textContent === player && cells[c].textContent === player) {
            return 'win';
        } else if (cells[a].textContent === bot && cells[b].textContent === bot && cells[c].textContent === bot) {
            return 'lose';
        }
    }
    return 'draw';
};

function resetGame() {
    cells.forEach((cell) => {
        cell.textContent = '';
        cell.addEventListener('click', cellClickHandlers.get(cell));
    });
}

resetButton.addEventListener('click', () => {
    resetGame();
    currentPlayer = null;
    botPlayer = null;
    playerSelection.style.display = 'block';
});

botMove = () => {
    const emptyCells = Array.from(cells).filter(cell => cell.textContent === '');
    if (emptyCells.length > 0) {
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        randomCell.textContent = botPlayer;
        randomCell.removeEventListener('click', cellClickHandlers.get(randomCell));
    }
};