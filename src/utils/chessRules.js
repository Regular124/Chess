// Правила шахматной игры
export const chessRules = {
    // Инициализация начальной позиции
    getInitialBoard: () => {
        const board = Array(8).fill(null).map(() => Array(8).fill(null))

        // Расстановка пешек
        for (let i = 0; i < 8; i++) {
            board[1][i] = { type: 'pawn', color: 'black' }
            board[6][i] = { type: 'pawn', color: 'white' }
        }

        // Расстановка остальных фигур
        const backRow = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook']

        for (let i = 0; i < 8; i++) {
            board[0][i] = { type: backRow[i], color: 'black' }
            board[7][i] = { type: backRow[i], color: 'white' }
        }

        return board
    },

    // Проверка, может ли фигура ходить в указанную позицию
    isValidMove: (board, fromRow, fromCol, toRow, toCol, piece) => {
        const targetPiece = board[toRow][toCol]

        // Не может брать фигуру того же цвета
        if (targetPiece && targetPiece.color === piece.color) {
            return false
        }

        // Проверка правил движения для каждой фигуры
        switch (piece.type) {
            case 'pawn':
                return isValidPawnMove(board, fromRow, fromCol, toRow, toCol, piece)
            case 'rook':
                return isValidRookMove(board, fromRow, fromCol, toRow, toCol)
            case 'knight':
                return isValidKnightMove(fromRow, fromCol, toRow, toCol)
            case 'bishop':
                return isValidBishopMove(board, fromRow, fromCol, toRow, toCol)
            case 'queen':
                return isValidQueenMove(board, fromRow, fromCol, toRow, toCol)
            case 'king':
                return isValidKingMove(fromRow, fromCol, toRow, toCol)
            default:
                return false
        }
    },

    // Проверка шаха
    isInCheck: (board, color) => {
        // Найти короля
        let kingRow, kingCol
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col]
                if (piece && piece.type === 'king' && piece.color === color) {
                    kingRow = row
                    kingCol = col
                    break
                }
            }
        }

        // Проверить, бьет ли какая-либо фигура короля
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const piece = board[row][col]
                if (piece && piece.color !== color) {
                    if (chessRules.isValidMove(board, row, col, kingRow, kingCol, piece)) {
                        return true
                    }
                }
            }
        }

        return false
    },

    // Проверка, есть ли у игрока ходы
    hasValidMoves: (board, color) => {
        for (let fromRow = 0; fromRow < 8; fromRow++) {
            for (let fromCol = 0; fromCol < 8; fromCol++) {
                const piece = board[fromRow][fromCol]
                if (piece && piece.color === color) {
                    for (let toRow = 0; toRow < 8; toRow++) {
                        for (let toCol = 0; toCol < 8; toCol++) {
                            if (chessRules.isValidMove(board, fromRow, fromCol, toRow, toCol, piece)) {
                                // Проверка, не приведет ли ход к шаху
                                const newBoard = JSON.parse(JSON.stringify(board))
                                newBoard[toRow][toCol] = piece
                                newBoard[fromRow][fromCol] = null

                                if (!chessRules.isInCheck(newBoard, color)) {
                                    return true
                                }
                            }
                        }
                    }
                }
            }
        }
        return false
    }
}

// Вспомогательные функции для проверки ходов

const isValidPawnMove = (board, fromRow, fromCol, toRow, toCol, piece) => {
    const direction = piece.color === 'white' ? -1 : 1
    const startRow = piece.color === 'white' ? 6 : 1

    // Простой ход вперёд
    if (fromCol === toCol && !board[toRow][toCol]) {
        // Один шаг вперёд
        if (toRow === fromRow + direction) {
            return true
        }
        // Два шага с начальной позиции
        if (fromRow === startRow && toRow === fromRow + 2 * direction) {
            return !board[fromRow + direction][fromCol]
        }
    }

    // Взятие по диагонали
    if (Math.abs(fromCol - toCol) === 1 && toRow === fromRow + direction) {
        const targetPiece = board[toRow][toCol]
        return targetPiece && targetPiece.color !== piece.color
    }

    return false
}

const isValidRookMove = (board, fromRow, fromCol, toRow, toCol) => {
    // Должна двигаться по прямой линии
    if (fromRow !== toRow && fromCol !== toCol) {
        return false
    }

    // Проверка на препятствия
    const rowStep = fromRow === toRow ? 0 : (toRow > fromRow ? 1 : -1)
    const colStep = fromCol === toCol ? 0 : (toCol > fromCol ? 1 : -1)

    let currentRow = fromRow + rowStep
    let currentCol = fromCol + colStep

    while (currentRow !== toRow || currentCol !== toCol) {
        if (board[currentRow][currentCol]) {
            return false
        }
        currentRow += rowStep
        currentCol += colStep
    }

    return true
}

const isValidKnightMove = (fromRow, fromCol, toRow, toCol) => {
    const rowDiff = Math.abs(toRow - fromRow)
    const colDiff = Math.abs(toCol - fromCol)
    return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2)
}

const isValidBishopMove = (board, fromRow, fromCol, toRow, toCol) => {
    // Должна двигаться по диагонали
    if (Math.abs(toRow - fromRow) !== Math.abs(toCol - fromCol)) {
        return false
    }

    // Проверка на препятствия
    const rowStep = toRow > fromRow ? 1 : -1
    const colStep = toCol > fromCol ? 1 : -1

    let currentRow = fromRow + rowStep
    let currentCol = fromCol + colStep

    while (currentRow !== toRow) {
        if (board[currentRow][currentCol]) {
            return false
        }
        currentRow += rowStep
        currentCol += colStep
    }

    return true
}

const isValidQueenMove = (board, fromRow, fromCol, toRow, toCol) => {
    // Проверяем, какая фигура может ходить по этой линии
    if (fromRow === toRow || fromCol === toCol) {
        return isValidRookMove(board, fromRow, fromCol, toRow, toCol)
    } else if (Math.abs(toRow - fromRow) === Math.abs(toCol - fromCol)) {
        return isValidBishopMove(board, fromRow, fromCol, toRow, toCol)
    }

    return false
}

const isValidKingMove = (fromRow, fromCol, toRow, toCol) => {
    const rowDiff = Math.abs(toRow - fromRow)
    const colDiff = Math.abs(toCol - fromCol)
    return rowDiff <= 1 && colDiff <= 1
}
