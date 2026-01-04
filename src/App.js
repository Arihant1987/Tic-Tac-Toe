import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import useTicTacToe from './use-tic-tac-toe';

//const initialState = () => Array(9).fill(null);
function App() {
  //const [board, setBoard] = useState(initialState);
  const {board, handleClick, resetGame, getStatusMessage, calculateWinner} = useTicTacToe();
  console.log(board);
  return (
  <div className='game'>
    <div className='status'>
      <p>{getStatusMessage(board)}</p>
      <button className='reset-game' onClick={resetGame}>Reset Game</button>
     </div>
     <div className='board'>
      {board.map((item,index) => {
        return <button className="cell" key={index} onClick={()=>handleClick(index)}
        disabled={item !== null}>{item}</button>
      })}
     </div>
  </div>
  );
}

export default App;
