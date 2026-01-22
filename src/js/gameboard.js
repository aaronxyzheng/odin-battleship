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

        if(orientation !== "vertical" && orientation !== "horizontal") {
            throw new Error("Mis-typed orientation");
        }

        const isHorizontal = orientation === "horizontal";
        const rowDelta = isHorizontal ? 0 : 1;
        const colDelta = isHorizontal ? 1 : 0;

        const endRow = rowStart + rowDelta * (ship.length - 1);
        const endCol = colStart + colDelta * (ship.length - 1);
        if(endRow > 9 || endCol > 9) {
            throw new Error("Index out of range");
        }


        for(let i = 0; i < ship.length; i++) {
            if(this.board[rowStart + rowDelta * i][colStart + colDelta * i] !== null) {
                throw new Error("Ship placement will cause overlapping ships")
            }
        }

        for(let i = 0; i < ship.length; i++) {
            const row = rowStart + rowDelta * i;
            const col = colStart + colDelta * i;
            this.board[row][col] = ship;
        }
    }
}



export default GameBoard;