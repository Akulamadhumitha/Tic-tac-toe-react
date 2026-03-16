import React from "react";
import "./reset.css";
export default function Reset({resetGame}){
    return (
        <>
          <button className="reset-btn" onClick={resetGame}>Reset</button>
        </>
    )
}