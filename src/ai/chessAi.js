// Простой шахматный бот с использованием алгоритма минимизации максимумов (minimax)
import { chessRules } from '../utils/chessRules'

const PIECE_VALUES = {
    pawn: 1,
    knight: 3,
    bishop: 3.5,
    rook: 5,
    queen: 9,
    king: 0
}

export const getAIMove = (board, color) => {
    // Используем mini-max с альфа-бета отсечением и глубиной 2
    let bestMove = null
    let bestValue = -Infinity
    let alpha = -Infinity
    let beta = Infinity

    for (let fromRow = 0; fromRow < 8; fromRow++) {
        for (let fromCol = 0; fromCol < 8; fromCol++) {
            const piece = board[fromRow][fromCol]
            if (piece && piece.color === color) {
                for (let toRow = 0; toRow < 8; toRow++) {
                    for (let toCol = 0; toCol < 8; toCol++) {
                        // Проверяем валидный ход
                        if (chessRules.isValidMove(board, fromRow, fromCol, toRow, toCol, piece)) {
                            const newBoard = JSON.parse(JSON.stringify(board))
                            newBoard[toRow][toCol] = piece
                            newBoard[fromRow][fromCol] = null

                            // Проверяем, не поставим ли мы себя под шах
                            if (!chessRules.isInCheck(newBoard, color)) {
                                const value = miniMax(newBoard, 2, false, alpha, beta, color)
                                if (value > bestValue) {
                                    bestValue = value
                                    bestMove = { fromRow, fromCol, toRow, toCol }
                                }
                                alpha = Math.max(alpha, bestValue)

                                // Альфа-бета отсечение
                                if (beta <= alpha) break
                            }
                        }
                    }
                }
            }
        }
    }

    return bestMove
}

// MiniMax алгоритм с альфа-бета отсечением
const miniMax = (board, depth, isMaximizing, alpha, beta, color) => {
    const opponentColor = color === 'white' ? 'black' : 'white'

    // Проверка конца игры или глубины
    if (depth === 0 || gameOver(board, color)) {
        return evaluateBoard(board, color)
    }

    if (isMaximizing) {
        let maxEval = -Infinity
        for (let fromRow = 0; fromRow < 8; fromRow++) {
            for (let fromCol = 0; fromCol < 8; fromCol++) {
                const piece = board[fromRow][fromCol]
                if (piece && piece.color === color) {
                    for (let toRow = 0; toRow < 8; toRow++) {
                        for (let toCol = 0; toCol < 8; toCol++) {
                            // Проверяем валидный ход
                            if (chessRules.isValidMove(board, fromRow, fromCol, toRow, toCol, piece)) {
                                const newBoard = JSON.parse(JSON.stringify(board))
                                newBoard[toRow][toCol] = piece
                                newBoard[fromRow][fromCol] = null

                                // Проверяем, не поставим ли мы себя под шах
                                if (!chessRules.isInCheck(newBoard, color)) {
                                    const eval1 = miniMax(newBoard, depth - 1, false, alpha, beta, color)
                                    maxEval = Math.max(maxEval, eval1)
                                    alpha = Math.max(alpha, eval1)

                                    // Альфа-бета отсечение
                                    if (beta <= alpha) break
                                }
                            }
                        }
                    }
                }
            }
        }
        return maxEval
    } else {
        let minEval = Infinity
        for (let fromRow = 0; fromRow < 8; fromRow++) {
            for (let fromCol = 0; fromCol < 8; fromCol++) {
                const piece = board[fromRow][fromCol]
                if (piece && piece.color === opponentColor) {
                    for (let toRow = 0; toRow < 8; toRow++) {
                        for (let toCol = 0; toCol < 8; toCol++) {
                            // Проверяем валидный ход
                            if (chessRules.isValidMove(board, fromRow, fromCol, toRow, toCol, piece)) {
                                const newBoard = JSON.parse(JSON.stringify(board))
                                newBoard[toRow][toCol] = piece
                                newBoard[fromRow][fromCol] = null

                                // Проверяем, не поставим ли мы себя под шах
                                if (!chessRules.isInCheck(newBoard, opponentColor)) {
                                    const eval2 = miniMax(newBoard, depth - 1, true, alpha, beta, color)
                                    minEval = Math.min(minEval, eval2)
                                    beta = Math.min(beta, eval2)

                                    // Альфа-бета отсечение
                                    if (beta <= alpha) break
                                }
                            }
                        }
                    }
                }
            }
        }
        return minEval
    }
}

// Оценка доски для бота
const evaluateBoard = (board, color) => {
    let evaluation = 0

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const piece = board[row][col]
            if (piece) {
                // Оценка материала
                const value = PIECE_VALUES[piece.type]
                evaluation += piece.color === color ? value : -value

                // Бонус за центральные позиции пешек
                if (piece.type === 'pawn') {
                    if ((row === 3 && piece.color === 'white') || (row === 4 && piece.color === 'black')) {
                        const centerBonus = [3, 4].includes(col) ? 0.5 : col >= 2 && col <= 5 ? 0.25 : 0
                        evaluation += piece.color === color ? centerBonus : -centerBonus
                    }
                }

                // Бонус за безопасность короля
                if (piece.type === 'king') {
                    const kingSafety = getKingSafety(board, row, col)
                    evaluation += piece.color === color ? kingSafety : -kingSafety
                }
            }
        }
    }

    return evaluation
}

// Оценка безопасности короля
const getKingSafety = (board, row, col) => {
    let safety = 0

    // Проверяем окружение короля на 3 клетки в каждом направлении
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            const newRow = row + dr
            const newCol = col + dc

            if (newRow >= 0 && newRow < 8 && newCol >= 0 && newCol < 8) {
                // Если вокруг короля нет фигур противников, добавляем бонус
                if (!board[newRow][newCol]) {
                    safety += 0.1
                }
            }
        }
    }

    return safety
}

// Проверка конца игры (мат или пат)
const gameOver = (board, color) => {
    // Если у игрока нет ходов и он под шахом - это мат
    if (chessRules.isInCheck(board, color) && !chessRules.hasValidMoves(board, color)) {
        return true
    }

    // Если у игрока нет ходов но не под шахом - это пат
    if (!chessRules.hasValidMoves(board, color)) {
        return true
    }

    return false
}
