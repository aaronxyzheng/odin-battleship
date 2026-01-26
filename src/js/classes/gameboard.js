class Cell {
    constructor(ship = null) {
        this.hit = false;
        this.ship = ship;
    }
}

class GameBoard {
    constructor() {
        this.board = this.#createGrid();
        this.ships = [];
    }

    #createGrid() {
        const grid = [];
        for (let i = 1; i <= 10; i++) {
            const row = [];
            for (let j = 1; j <= 10; j++) {
                row.push(new Cell());
            }
            grid.push(row);
        }

        return grid;
    }

    canPlace(ship, rowStart, colStart, orientation) {
        if (rowStart < 0 || rowStart > 9 || colStart < 0 || colStart > 9) {
            return false
        }

        const isHorizontal = orientation === "horizontal";
        const rowDelta = isHorizontal ? 0 : 1;
        const colDelta = isHorizontal ? 1 : 0;

        const endRow = rowStart + rowDelta * (ship.length - 1);
        const endCol = colStart + colDelta * (ship.length - 1);
        if (endRow > 9 || endCol > 9) {
            return false
        }

        for (let i = 0; i < ship.length; i++) {
            if (this.board[rowStart + rowDelta * i][colStart + colDelta * i].ship !== null) {
               return false;
            }
        }

        return true;
    }

    placeShip(ship, rowStart, colStart, orientation) {

        if (rowStart < 0 || rowStart > 9 || colStart < 0 || colStart > 9) {
            throw new Error("Index out of range");
        }

        if (orientation !== "vertical" && orientation !== "horizontal") {
            throw new Error("Mis-typed orientation");
        }

        const isHorizontal = orientation === "horizontal";
        const rowDelta = isHorizontal ? 0 : 1;
        const colDelta = isHorizontal ? 1 : 0;

        const endRow = rowStart + rowDelta * (ship.length - 1);
        const endCol = colStart + colDelta * (ship.length - 1);
        if (endRow > 9 || endCol > 9) {
            throw new Error("Index out of range");
        }

        for (let i = 0; i < ship.length; i++) {
            if (this.board[rowStart + rowDelta * i][colStart + colDelta * i].ship !== null) {
                throw new Error("Ship placement will cause overlapping ships");
            }
        }

        for (let i = 0; i < ship.length; i++) {
            const row = rowStart + rowDelta * i;
            const col = colStart + colDelta * i;
            this.board[row][col].ship = ship;
        }
        this.ships.push(ship);
    }

    receiveAttack(x, y) {
        const cell = this.board[x][y];
        if (cell.hit === false) {
            cell.hit = true;
            if (cell.ship) cell.ship.hit();
        }
    }

    allShipsSunk() {
        let allSunk = true;
        for (let ship of this.ships) {
            if (!ship.isSunk()) {
                allSunk = false;
            }
        }
        return allSunk;
    }

    createDOM(empty = false) {
        const board = document.createElement("div");
        board.classList.add("board");
    
        board.appendChild(document.createElement("div"));
        for (let i = 1; i <= 10; i++) {
            const xAxisLabel = document.createElement("div");
            xAxisLabel.textContent = i;
            xAxisLabel.classList.add("coordinate");
            board.appendChild(xAxisLabel);
        }
    
        const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
        for (let i = 1; i <= 10; i++) {
            const yAxisLabel = document.createElement("div");
            yAxisLabel.textContent = letters[i - 1];
            yAxisLabel.classList.add("coordinate");
            board.appendChild(yAxisLabel);
            for (let j = 1; j <= 10; j++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");
                cell.setAttribute("x-axis", j-1);
                cell.setAttribute("y-axis", i-1);

                if(empty === false && this.board[i-1][j-1].ship !== null) {
                    cell.style.backgroundColor = "#699bf7";
                }

                board.appendChild(cell);
            }
        }
    
        board.classList.add("player");
    
        return board;
    }

    createEmptyDOM() {
        const value = this.createDOM(true);
        return value;
    }

    static markHit(cell, hitSomething) {
        const circle = document.createElement("circle");
        circle.classList.add("circle")
        if(hitSomething) circle.classList.add("hit")

        cell.appendChild(circle);
    }
}

export default GameBoard;
