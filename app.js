const cells = document.querySelectorAll(".cell");
const currentTurn = document.getElementById("current-turn");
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
        turnStatus.innerText = result === "TIE" ? "It's a tie" : `Player ${result} wins`;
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
