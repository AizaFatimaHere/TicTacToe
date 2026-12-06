const cells = document.querySelectorAll(".cell");
let currentTurn = document.getElementById("current-turn");
const turnStatus = document.getElementById("turn-status");
let board = Array(9).fill("");
let currentPlayer = "X";
let isActive = true;

const WIN = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

cells.forEach(cell => cell.addEventListener("click", cellClicked));

function cellClicked(event) {
    const index = Number(event.currentTarget.dataset.index);
    if (!isActive || board[index] !== "") return;

    board[index] = currentPlayer;
    event.currentTarget.innerText = currentPlayer;

    const result = checkWinner();
    if (result !== null) {
        isActive = false;
        document.getElementById("overlay-msg").innerText =
            result === "TIE" ? "ITS A TIE.. BORING" : `Player ${result} WINS!`;
        document.getElementById("overlay").classList.remove("hidden");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    currentTurn.innerText = currentPlayer;
}

function checkWinner() {
    for (const [a, b, c] of WIN) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return board.includes("") ? null : "TIE";
}

document.getElementById("restart-btn").addEventListener("click", restart);

function restart() {
    board = Array(9).fill("");
    currentPlayer = "X";
    isActive = true;
    currentTurn.innerText = "X";
    turnStatus.innerHTML = 'player <span id="current-turn">X</span>\'s turn';
    currentTurn = document.getElementById("current-turn");
    cells.forEach(cell => cell.innerText = "");
    document.getElementById("overlay").classList.add("hidden");
}
