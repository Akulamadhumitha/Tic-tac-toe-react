import React, { use } from 'react'
import { useState } from 'react';
import ScoreBoard from './components/ScoreBoard';
import Reset from './components/Reset';
import './App.css'

import Board from "./components/Board"

function App() {
  const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ]
  const [gameOver,setGameOver] = useState(false);
  const [scores,setScores] = useState({xScore:0,oScore:0});
  const [board,setBoard] = useState(Array(9).fill(null));
  const [xPlaying,setXPlaying] = useState(true);
  // const board = ["X","X","X","X","X","X","X","X","X"];
  const HandleBoxClick = (boxIdx) => {
      const updatedBoard = board.map((ele,idx)=>{
        if(idx === boxIdx){
          return xPlaying === true ? "X" : "O";
        }
        else{
          return ele;
        }
      })
      const winner = CheckWin(updatedBoard);

      if(winner){
        if(winner === "O"){
          let {oScore} = scores;
          oScore+=1;
          setScores({...scores,oScore});
        }else{
          let {xScore} = scores;
          xScore+=1;
          setScores({...scores,xScore});
        }
      }

      setBoard(updatedBoard);
      setXPlaying(!xPlaying);
  };
   
  const CheckWin = (board) => {
      for(let i=0;i<winConditions.length;i++){
        const [x,y,z] = winConditions[i];

        if(board[x] && board[x]==board[y] && board[y]==board[z]){
          setGameOver(true);
          return board[x];
        }
      }
  };
  const resetGame = () => {
       setGameOver(false);
       setBoard(Array(9).fill(null));
  };

  return (
    <>

        < ScoreBoard scores={scores} xPlaying={xPlaying} />
        <Board board={board} onClick={gameOver ? resetGame : HandleBoxClick}/>
        <Reset resetGame={resetGame} />
      
      
    </>
  )
}

export default App
