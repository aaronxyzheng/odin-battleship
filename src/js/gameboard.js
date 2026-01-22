class GameBoard {
    constructor() {
        this.board = this.#createGrid();
    }

    #createGrid() {
        const grid = [];
        for(let i = 1; i <= 10; i++) {
            const row = [];
            for(let j = 1; j <= 10; j++) {
                row.push(null)
            }
            grid.push(row);
        }

        return grid;
    }

    placeShip(ship, rowStart, colStart, orientation) {
        if((rowStart < 0 || rowStart > 9 || colStart < 0 || colStart > 9)) {
            throw new Error("Index out of range");
        }

        if(orientation === "horizontal") {
            if(colStart + ship.length > 10) {
                throw new Error("Index out of range");
            }
        }

        if(orientation === "vertical") {
            if(rowStart + ship.length > 10) {
                throw new Error("Index out of range");
            }
        }


        if(orientation !== "vertical" && orientation !== "horizontal") {
            throw new Error("Mistyped orientation");
        }

        if(orientation === "horizontal") {
            for(let i = 0; i < ship.length; i++) {
                if(this.board[rowStart][colStart + i] !== null) {
                    throw new Error("Ship placement will cause overlapping ship")
                }
            }
            for(let i = 0; i < ship.length; i++) {
                this.board[rowStart][colStart + i] = ship;
            }
        }
        if(orientation === "vertical") {
            for(let i = 0; i < ship.length; i++) {
                if(this.board[rowStart + i][colStart] !== null) {
                    throw new Error("Ship placement will cause overlapping ship")
                }
            }
            for(let i = 0; i < ship.length; i++) {
                this.board[rowStart + i][colStart] = ship;
            }
        }
    }
}



export default GameBoard;