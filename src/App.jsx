import React from 'react'
import ChessBoard from './components/ChessBoard'
import GameInfo from './components/GameInfo'
import MoveHistory from './components/MoveHistory'
import useChessGame from './hooks/useChessGame'
import './styles/App.css'

function App() {
  const {
    board,
    selectedPiece,
    validMoves,
    currentPlayer,
    moveHistory,
    capturedPieces,
    gameStatus,
    handleSquareClick,
    resetGame,
    isPlayingAgainstBot,
    togglePlayAgainstBot
  } = useChessGame()

  return (
    <div className="app">
      <header className="app-header">
        <h1>Шахматы</h1>
        <div className="controls">
          <button onClick={togglePlayAgainstBot} className="toggle-bot-button">
            {isPlayingAgainstBot ? 'Играть против человека' : 'Играть против бота'}
          </button>
          <button onClick={resetGame} className="reset-button">Новая игра</button>
        </div>
      </header>

      <div className="game-container">
        <GameInfo
          currentPlayer={currentPlayer}
          gameStatus={gameStatus}
        />

        <div className="board-container">
          <ChessBoard
            board={board}
            selectedPiece={selectedPiece}
            validMoves={validMoves}
            onSquareClick={handleSquareClick}
          />
        </div>

        <MoveHistory
          moveHistory={moveHistory}
          capturedPieces={capturedPieces}
        />
      </div>
    </div>
  )
}

export default App
