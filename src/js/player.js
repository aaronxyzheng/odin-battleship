import GameBoard from "./gameboard";

class Player {
    constructor() {
        this.gameBoard = new GameBoard();
    }
}

class humanPlayer extends Player {
    makeMove() {
        console.log("Human Player has moved");
    }
}

class computerPlayer extends Player {
    makeMove() {
        console.log("Computer has moved");
    }
}

export {humanPlayer, computerPlayer}