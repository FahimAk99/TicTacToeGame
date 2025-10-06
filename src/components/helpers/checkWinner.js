function isWinner(board, symbol) {
    // For rows
    if(board[0] == board[1] && board[1] == board[2] && board[2] == symbol) return symbol;  // For row 1
    if(board[3] == board[4] && board[4] == board[5] && board[5] == symbol) return symbol;  // For row 2
    if(board[6] == board[7] && board[7] == board[8] && board[8] == symbol) return symbol;  // For row 3

    // For columns
    if(board[0] == board[3] && board[3] == board[6] && board[6] == symbol) return symbol;  // For column 1
    if(board[1] == board[4] && board[4] == board[7] && board[7] == symbol) return symbol;  // For column 2
    if(board[2] == board[5] && board[5] == board[8] && board[8] == symbol) return symbol;  // For column 3

    // For diagonals
    if(board[0] == board[4] && board[4] == board[8] && board[8] == symbol) return symbol;  // For diagonal 1
    if(board[2] == board[4] && board[4] == board[6] && board[6] == symbol) return symbol;  // For diagonal 2

    return "";
}

export default isWinner;