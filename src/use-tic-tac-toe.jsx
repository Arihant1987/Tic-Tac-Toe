import { useState } from "react";

const initialState = () => Array(9).fill(null);

const useTicTacToe = () => {
     const [board, setBoard] = useState(initialState());
     const [isXTurnNext, setIsXTurnNext] = useState(true);
     const WINNING_PATTERNS = [
        [0,1,2,],
        [3,4,5],
        [6,7,8],
        [0,4,8],
        [2,4,6],
        [0,3,6],
        [1,4,7],
        [2,5,8]
     ];

     const handleClick = (index) => {
        const winner = calculateWinner(board);
        if(winner || board[index]) return;
        const newBoard = [...board];
        newBoard[index] = isXTurnNext ? 'X' : 'O';
        setIsXTurnNext(!isXTurnNext);
        setBoard(newBoard);
     };

     const resetGame = () => {
        setBoard(initialState());
        setIsXTurnNext(true);
     };

     const getStatusMessage = (board) => {
        const winner = calculateWinner(board);
        if(winner) return `Player ${winner} wins!!!`;
        else if(!board.includes(null)) return `It's draw`;
        else return `Player ${isXTurnNext ? "X" : "O"} turn`;
     };

     const calculateWinner = (currentBoard) => {
        for(let i=0; i<WINNING_PATTERNS.length ; i++) {
            const [a,b,c] = WINNING_PATTERNS[i];
            if(currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
                return currentBoard[a];
            }
        }
        return null;
     };

     return {board, handleClick, resetGame, getStatusMessage, calculateWinner};
}

export default useTicTacToe;