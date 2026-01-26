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
        for (let ship of ships) {
            this.gameBoard.placeShip(...ship);
        }
        shipPlacer.removeAll();
    }

    async makeMove(opponent, opponentBoard) {
        const controller = new AbortController();

        return new Promise((resolve) => {
            for (const cell of opponentBoard.querySelectorAll(".cell")) {
                cell.addEventListener(
                    "click",
                    () => {
                        const result = this.attack(opponent, cell);
                        if (result === "hitShip" || result === "hitNothing") {
                            const hitSomething = result === "hitShip" ? true : false;
                            GameBoard.markHit(cell, hitSomething);
                            controller.abort();
                            resolve(cell); // resolves the promise on a successful attack
                        }
                    },
                    { signal: controller.signal },
                );
            }
        });
    }

    attack(opponent, DomCell) {
        const x = DomCell.getAttribute("x-axis");
        const y = DomCell.getAttribute("y-axis");
        const boardCell = opponent.gameBoard.board[y][x];
        if (boardCell.hit) {
            return "invalid";
        } else if (boardCell.ship) {
            boardCell.ship.hit();
            boardCell.hit = true;
            return "hitShip";
        } else {
            boardCell.hit = true;
            return "hitNothing";
        }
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
    async makeMove(opponent, opponentBoard) {
        return new Promise((resolve) => {
            console.log([opponent, opponentBoard]);
            let move = null;
            let hitShip = false;
            let cell, x, y;
            while (move === null) {
                x = Math.floor(Math.random() * 10);
                y = Math.floor(Math.random() * 10);
                cell = opponent.gameBoard.board[y][x];
                console.log(cell);
                if (cell.hit === false) {
                    move = [x, y];
                    if (cell.ship !== null) hitShip = true;
                }
            }

            if (hitShip) cell.ship.hit();
            cell.hit = true;

            setTimeout(() => {
                const domCell = opponentBoard.querySelector(`.cell[x-axis="${x}"][y-axis="${y}"]`);
                GameBoard.markHit(domCell, hitShip);
                resolve();
            }, 1000);
        });
    }
}

export { humanPlayer, computerPlayer };
