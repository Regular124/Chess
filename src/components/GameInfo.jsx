import React from 'react'

const GameInfo = ({ currentPlayer, gameStatus }) => {
    return (
        <div className="game-info">
            <div className="current-player">
                <span>Ходят: </span>
                <span className={currentPlayer}>{currentPlayer === 'white' ? 'Белые' : 'Чёрные'}</span>
            </div>

            {gameStatus && (
                <div className="game-status">
                    <span>{gameStatus}</span>
                </div>
            )}
        </div>
    )
}

export default GameInfo
