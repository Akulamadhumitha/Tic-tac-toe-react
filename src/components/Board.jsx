import React from "react";
import { useState } from "react";
import Box from "./Box"

import "./Board.css";
const Board = ({board,onClick}) => {
    return (
        <>
          <div className="board">
            {board.map((ele,idx)=>{
                
                return <Box  value={ele} onClick={()=> ele===null && onClick(idx)}   />
            })
            }
          
          </div>
        </>
    )
}
export default Board;