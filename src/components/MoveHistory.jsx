import React from 'react'

const MoveHistory = ({ moveHistory, capturedPieces }) => {
    return (
        <div className="move-history">
            <h3>История ходов</h3>
            <div className="moves-list">
                {moveHistory.map((move, index) => (
                    <div key={index} className="move-item">
                        {Math.floor(index / 2) + 1}. {move}
                    </div>
                ))}
            </div>

            <h3>Съеденные фигуры</h3>
            <div className="captured-pieces">
                {capturedPieces.white.length > 0 && (
                    <div>
                        <strong>Белые:</strong>
                        {capturedPieces.white.map((piece, index) => (
                            <span key={index} className="captured-piece">{piece}</span>
                        ))}
                    </div>
                )}
                {capturedPieces.black.length > 0 && (
                    <div>
                        <strong>Чёрные:</strong>
                        {capturedPieces.black.map((piece, index) => (
                            <span key={index} className="captured-piece">{piece}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default MoveHistory
