import React from 'react'
import '../styles/Piece.css'

const Piece = ({ piece }) => {
    if (!piece) return null

    const { type, color } = piece
    const pieceSymbol = {
        king: color === 'white' ? '♔' : '♚',
        queen: color === 'white' ? '♕' : '♛',
        rook: color === 'white' ? '♖' : '♜',
        bishop: color === 'white' ? '♗' : '♝',
        knight: color === 'white' ? '♘' : '♞',
        pawn: color === 'white' ? '♙' : '♟'
    }

    return (
        <div className={`piece ${color}`}>
            {pieceSymbol[type]}
        </div>
    )
}

export default Piece
