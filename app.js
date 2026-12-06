let board=Array(9).fill("");
let currentPlayer = "X";
let isActive=true;
const cells=document.querySelectorAll(".cell");
const turnStatus = document.getElementById("turn-status");
const currTurn=document.getElementById("current-turn")

const overlay=document.getElementById('overlay');
const overlayMsg=document.getElementById('overlay-msg');
const restartBtn=document.getElementById('restart-btn');

const WIN=[  
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener('click',cellClicked);
})

function cellClicked(event){
    const clicked=event.target;
    const clickedId=parseInt(clicked.getAttribute('data-index'));
    console.log(`${clickedId} clicked`);

    if(board[clickedId]!=="" || !isActive || currentPlayer !== "X") return;

    board[clickedId]=currentPlayer;
    clicked.innerText=currentPlayer;
    
    const res=checkWinner();
    if(res!==null){
        isActive=false;
        if(res==="TIE"){
            overlayMsg.innerText="ITS A TIE.. BORING";
        } else{
            overlayMsg.innerText=`Player ${res} WINS!`;
        }
        overlay.classList.remove('hidden');
        return;
    }
    //currentPlayer=currentPlayer==="X"?"O":"X";
    currentPlayer="O";
    currTurn.innerText=currentPlayer;
    console.log(`turn: ${currentPlayer} \ncurrent board state:`, board);
    setTimeout(compMove,400);
}

function compMove(){
    if(!isActive) return;

    let bestScore=-Infinity;
    let bestMove;

    for(let i=0;i<9;i++){
        if(board[i]===""){
            board[i]="O";
            let score=minimax(board,0,false);
            board[i]="";
            if(score>bestScore){
                bestScore=score;
                bestMove=i;
            }
        }
    }

    board[bestMove]="O";
    const compCell = document.querySelector(`.cell[data-index="${bestMove}"]`);
    compCell.innerText="O";

    const res=checkWinner();
    if(res!==null){
        isActive=false;
        if(res==="TIE"){
            overlayMsg.innerText="ITS A TIE.. BORING";
        } else{
            overlayMsg.innerText=`Player ${res} WINS!`;
        }
        overlay.classList.remove('hidden')
    }
    currentPlayer="X";
    currTurn.innerText=currentPlayer;
}

restartBtn.addEventListener('click',restart);

function restart(){
    board=Array(9).fill("");
    currentPlayer="X";
    currTurn.innerText="X";
    isActive=true;
    cells.forEach(cell=>{
        cell.innerText="";
    })
    overlay.classList.add('hidden');
}

function checkWinner(currBoard=board) {
    for(let combi of WIN)
    {
        const [a,b,c]=combi;
        if(currBoard[a]!==""&&currBoard[a]===currBoard[b] && currBoard[a]===currBoard[c])
        {
            return currBoard[a];
        }
    }
    if(!currBoard.includes("")) return "TIE";
    return null;
}

//main juiceeee
function minimax(tBoard,depth,isMaxim){

    if(checkWinner(tBoard)!==null){
        switch(checkWinner(tBoard)){
            case "O":
                return 10;
                break;
            case "X":
                return -10;
                break;
            case "TIE":
                return 0;
                break;
            default:
                return 0;
        }
    }

    if(isMaxim){
        let bestScore=-Infinity;
        for(let i=0;i<9;i++){
            if(tBoard[i]===""){
                tBoard[i]="O";
                let score = minimax(tBoard,depth+1,false);
                tBoard[i]="";
                bestScore=Math.max(score,bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore=Infinity;
        for(let i=0;i<9;i++){
            if(tBoard[i]===""){
                tBoard[i]="X";
                let score = minimax(tBoard,depth+1,true);
                tBoard[i]="";
                bestScore=Math.min(score,bestScore);
            }
        }
        return bestScore;
    }
}