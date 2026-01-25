import GameBoard from "./gameboard";
import shipPlaceMenu from "../dom/shipPlacing";

class Player {
    constructor() {
        this.gameBoard = new GameBoard();
    }
}

class humanPlayer extends Player {
    async setShipPosition() {
        const shipPlacer = new shipPlaceMenu();
        const ships = await shipPlacer.getShipPositions();
        console.log(ships);
        for(let ship of ships) {
            this.gameBoard.placeShip(...ship);
        }
        shipPlacer.removeAll();
    }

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