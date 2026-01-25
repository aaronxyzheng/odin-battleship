import GameBoard from "./gameboard";
import Ship from "./ship";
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
        for (let ship of ships) {
            this.gameBoard.placeShip(...ship);
        }
        shipPlacer.removeAll();
    }

    makeMove() {
        console.log("Human Player has moved");
    }
}

class computerPlayer extends Player {
    setShipPosition() {
        const shipSizes = [5, 4, 3, 3, 2];

        for (const shipSize of shipSizes) {
            while (true) {
                const orientation = Math.random() < 0.5 ? "vertical" : "horizontal";
                const values = [
                    new Ship(shipSize),
                    Math.floor(Math.random() * 10),
                    Math.floor(Math.random() * 10),
                    orientation,
                ];
                if (this.gameBoard.canPlace(...values)) {
                    this.gameBoard.placeShip(...values);
                    break;
                }
            }
        }
    }
    makeMove() {
        console.log("Computer has moved");
    }
}

export { humanPlayer, computerPlayer };
