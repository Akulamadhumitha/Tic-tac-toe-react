import React, { use } from 'react'
import { useState } from 'react';
import './App.css'

import Board from "./components/Board"

function App() {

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
      setBoard(updatedBoard);
      setXPlaying(!xPlaying);
  };
  return (
    <>
        <Board board={board} onClick={HandleBoxClick}/>
        
      
      
    </>
  )
}

export default App
