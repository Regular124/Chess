import { useState, useEffect } from 'react'
import { chessRules } from '../utils/chessRules'
import { getAIMove } from '../ai/chessAI'

const useChessGame = () => {
    const [board, setBoard] = useState([])
    const [selectedPiece, setSelectedPiece] = useState(null)
    const [validMoves, setValidMoves] = useState([])
    const [currentPlayer, setCurrentPlayer] = useState('white')
    const [moveHistory, setMoveHistory] = useState([])
    const [capturedPieces, setCapturedPieces] = useState({ white: [], black: [] })
    const [gameStatus, setGameStatus] = useState('')
    const [isPlayingAgainstBot, setIsPlayingAgainstBot] = useState(false)

    // Инициализация игры
    useEffect(() => {
        resetGame()
    }, [])

    // Обновляем доску после каждого хода (включая ход бота)
    useEffect(() => {
        if (gameStatus || !isPlayingAgainstBot) return

        if (currentPlayer === 'black') {
            const bestMove = getAIMove(board, 'black')
            if (bestMove) {
                makeMove(bestMove.fromRow, bestMove.fromCol, bestMove.toRow, bestMove.toCol)
            }
        }
    }, [currentPlayer])

    const resetGame = () => {
        setBoard(chessRules.getInitialBoard())
        setSelectedPiece(null)
        setValidMoves([])
        setCurrentPlayer('white')
        setMoveHistory([])
        setCapturedPieces({ white: [], black: [] })
        setGameStatus('')
    }

    // Обработка клика по клетке
    const handleSquareClick = (row, col) => {
        const clickedPiece = board[row][col]

        // Если есть выбранная фигура и клик по валидной клетке
        if (selectedPiece && validMoves.some(move => move.row === row && move.col === col)) {
            makeMove(selectedPiece.row, selectedPiece.col, row, col)
            return
        }

        // Если клик по фигуре того же цвета, что и текущий игрок
        if (clickedPiece && clickedPiece.color === currentPlayer) {
            setSelectedPiece({ row, col, piece: clickedPiece })
            calculateValidMoves(row, col, clickedPiece)
            return
        }

        // Сброс выбора
        setSelectedPiece(null)
        setValidMoves([])
    }

    // Расчет возможных ходов
    const calculateValidMoves = (row, col, piece) => {
        const moves = []

        for (let toRow = 0; toRow < 8; toRow++) {
            for (let toCol = 0; toCol < 8; toCol++) {
                if (chessRules.isValidMove(board, row, col, toRow, toCol, piece)) {
                    moves.push({ row: toRow, col: toCol })
                }
            }
        }

        setValidMoves(moves)
    }

    // Выполнение хода
    const makeMove = (fromRow, fromCol, toRow, toCol) => {
        const newBoard = JSON.parse(JSON.stringify(board))
        const piece = newBoard[fromRow][fromCol]
        const capturedPiece = newBoard[toRow][toCol]

        // Добавляем фигуру в список съеденных
        if (capturedPiece) {
            setCapturedPieces(prev => ({
                ...prev,
                [currentPlayer]: [...prev[currentPlayer], capturedPiece.type.charAt(0).toUpperCase() + capturedPiece.type.slice(1)]
            }))
        }

        // Выполняем ход
        newBoard[toRow][toCol] = piece
        newBoard[fromRow][fromCol] = null

        // Обновляем историю ходов
        const moveNotation = `${String.fromCharCode(97 + fromCol)}${8 - fromRow} → ${String.fromCharCode(97 + toCol)}${8 - toRow}`
        setMoveHistory(prev => [...prev, moveNotation])

        // Переключаем игрока
        const nextPlayer = currentPlayer === 'white' ? 'black' : 'white'

        // Проверяем конец игры
        if (chessRules.hasValidMoves(newBoard, nextPlayer)) {
            setCurrentPlayer(nextPlayer)
        } else {
            setGameStatus(chessRules.isInCheck(newBoard, nextPlayer)
                ? `${currentPlayer === 'white' ? 'Чёрные' : 'Белые'} выиграли!`
                : 'Ничья')
        }

        // Обновляем доску
        setBoard(newBoard)
        setSelectedPiece(null)
        setValidMoves([])
    }

    const togglePlayAgainstBot = () => {
        setIsPlayingAgainstBot(prev => !prev)
        resetGame()
    }

    return {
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
    }
}

export default useChessGame
