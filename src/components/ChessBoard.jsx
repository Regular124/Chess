import React from 'react'
import Piece from './Piece.jsx'
import '../styles/ChessBoard.css'

const ChessBoard = ({ board, selectedPiece, validMoves, onSquareClick }) => {
    const isSquareSelected = (row, col) => {
        return selectedPiece && selectedPiece.row === row && selectedPiece.col === col
    }

    const isValidMove = (row, col) => {
        return validMoves.some(move => move.row === row && move.col === col)
    }

    return (
        <div className="chess-board">
            {board.map((row, rowIndex) => (
                <div key={rowIndex} className="board-row">
                    {row.map((piece, colIndex) => {
                        const isSelected = isSquareSelected(rowIndex, colIndex)
                        const isValidMoveSquare = isValidMove(rowIndex, colIndex)

                        return (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={`square ${rowIndex % 2 === colIndex % 2 ? 'light' : 'dark'} 
                  ${isSelected ? 'selected' : ''} 
                  ${isValidMoveSquare ? 'valid-move' : ''}`}
                                onClick={() => onSquareClick(rowIndex, colIndex)}
                            >
                                {piece && (
                                    <Piece piece={piece} />
                                )}
                            </div>
                        )
                    })}
                </div>
            ))}
        </div>
    )
}

export default ChessBoard
