import GameBoard from "../classes/gameboard";

class shipPlaceMenu {
    constructor(playerBoard) {
        // Variables
        this.board = playerBoard;
        this.boardDOM = GameBoard.createDOM();
        this.ships = [
            ["carrier", 5],
            ["battleship", 4],
            ["cruiser", 3],
            ["submarine", 3],
            ["destroyer", 2],
        ];

        this.placedShips = []; // Each child should be [shipObject, y, x, orientation]
    }

    getShipPositions() {
        this.placeBoard();
        this.bindCells();

        return this.placedShips;
    }

    placeBoard() {
        const body = document.querySelector("body");
        body.appendChild(this.boardDOM);
    }

    bindCells() {
        let orientation = "vertical";
        const shipLength = this.ships[0][1];
        const shipIndex = 0;

        const button = document.querySelector("button") 
        button.addEventListener("click", () => {
            orientation = orientation === "vertical" ? "horizontal" : "vertical";
        })
        
        // Bind Cells
        for(const cell of this.boardDOM.querySelectorAll(".cell")) {
            const x = parseInt(cell.getAttribute("x-axis"));
            const y = parseInt(cell.getAttribute("y-axis"));

            cell.addEventListener("mouseenter", () => {
                this.clearHighlighted()
                const values = [x, y, shipLength, orientation];
                const canHighlight = this.canHighlight(...values);
                this.highlight(...values, canHighlight)
            })

            cell.addEventListener("click", () => {
                if(this.canPlace(x, y)) {
                    this.board.placeShip(...[new Ship(shipLength), y, x, orientation])
                    shipIndex++;
                    if(shipIndex >= this.ships.length) {
                        console.log("All Ships picked")
                    }
                }      
            })
        }

        // Make cells empty if mouse off screen
        document.addEventListener('mouseover', (e) => {
            const board = document.querySelector('.board');
            if (!board.contains(e.target) || e.target.closest(".coordinate")) {
                this.clearHighlighted();
            }
        });
    }

    clearHighlighted() {
        for(const cell of this.boardDOM.querySelectorAll(".cell")) {
            if(!cell.hasAttribute("isShip")) {
                cell.style.backgroundColor = "white";
            }
        }
    }

    canHighlight(x, y, shipLength, orientation) {
        let xDelta = 0, yDelta = 0;
        orientation === "vertical" ? yDelta++ : xDelta++;

        if((x + shipLength * xDelta) > 10 || (y+shipLength * yDelta) > 10) {
            return false;
        }

        for(let i = 0; i < shipLength; i++) {
            const currentCell = document.querySelector(`.cell[x-axis="${x + xDelta * i}"][y-axis="${y + yDelta * i}"]`)
            if(currentCell.hasAttribute("isShip")) {
                return false;
            }
        }

        return true;
    }
    
    highlight(x, y, shipLength, orientation, canHighlight) {
        if(canHighlight) {
            let xDelta = 0, yDelta = 0;
            orientation === "vertical" ? yDelta++ : xDelta++;
            for(let i = 0; i < shipLength; i++) {
                const currentCell = document.querySelector(`.cell[x-axis="${x + xDelta * i}"][y-axis="${y + yDelta * i}"]`);
                currentCell.style.backgroundColor = "#699bf7";
            }
        } else {
            const cell = document.querySelector(`.cell[x-axis="${x}"][y-axis="${y}"]`);
            cell.style.backgroundColor = "#ff8577";
        }   
    }
}

export default shipPlaceMenu;