import React, { use } from 'react'
import { useState } from 'react'
function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [currentPlayer, setCurrentPlayer] = useState('x');
  const [winner, setWinner] = useState(null);
  const checkWinner = (board) => {
    const winCombos = [
      [0,1,2], [3,4,5], [6,7,8],       // rows
      [0,3,6], [1,4,7], [2,5,8],       // columns
      [0,4,8], [2,4,6]
    ]
    for(let combo of winCombos) {
      const[a,b,c] = combo;
      if(board[a] && board[a] === board[b] && board[b] === board[c]) {
        return true
      }
    }
    return false;
  }
  const makeMove = (index) => {
    if (winner) return;
    if(board[index] === "") {
      const newboard = [...board]
      newboard[index] = currentPlayer;
      setBoard(newboard);

      if(checkWinner(newboard)) {
        setWinner(currentPlayer);
        return;
      }
      setCurrentPlayer(currentPlayer === 'x' ? 'o' : 'x')
    }
    else {
      alert("cell already taken")
    }
  
  };
    
      const resetGame = () => {
    setBoard(Array(9).fill(""));
    setCurrentPlayer("X");
    setWinner("");
      }
return (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-8">

    {/* Title */}
    <h1 className="text-4xl font-bold mb-8 text-yellow-300 drop-shadow-md">
      🎉 Welcome to Tic Tac Toe! 🎉
    </h1>

    {/* Player Turn */}
    {!winner && (
      <p className="text-2xl font-semibold mb-8 text-cyan-300">
        🎮 Player <span className="text-pink-400">{currentPlayer.toUpperCase()}</span>'s Turn
      </p>
    )}

    {/* Game Board */}
    <div className="grid grid-cols-3 gap-5 mb-10">
      {board.map((cell, i) => (
        <div
          key={i}
          onClick={() => makeMove(i)}
          className="
            w-28 h-28 flex items-center justify-center text-5xl font-bold
            cursor-pointer bg-gray-800 rounded-xl
            transition-all duration-300 hover:bg-gray-700 hover:scale-105
            shadow-lg
          "
        >
          <span className={cell === "x" ? "text-pink-400" : "text-cyan-400"}>
            {cell.toUpperCase()}
          </span>
        </div>
      ))}
    </div>

    {/* Winner & Loser Messages */}
    {winner && (
      <div className="text-center mb-6">
        <p className="text-4xl font-extrabold text-green-400 drop-shadow-md mb-2">
          🏆 {winner.toUpperCase()} Wins! 🎉
        </p>

        <p className="text-xl text-red-300">
          😔 {winner === "x" ? "O" : "X"} Loses!
        </p>
      </div>
    )}

    {/* Reset Button */}
    <button
      onClick={resetGame}
      className="
        px-8 py-3 bg-blue-500 hover:bg-blue-600
        rounded-xl font-semibold text-lg transition-all duration-300
        shadow-lg hover:scale-105 mt-4
      "
    >
      🔄 Restart Game
    </button>
  </div>
);


}


export default TicTacToe