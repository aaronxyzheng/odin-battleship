import GameBoard from "../classes/gameboard";
import Ship from "../classes/ship";

class shipPlaceMenu {
    constructor(playerBoard) {
        // Variables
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

    async getShipPositions() {
        this.placeBoard();
        await this.bindCells();

        return this.placedShips;
    }

    placeBoard() {
        const body = document.querySelector("body");

        const banner = document.createElement("div");
        banner.classList.add("banner");
        banner.textContent = "Place your ships";
        body.appendChild(banner);

        const button = document.createElement("button");
        button.textContent = "Toggle Axis";
        body.appendChild(button);

        body.appendChild(this.boardDOM);
    }

    bindCells() {
        return new Promise((resolve) => {
            let orientation = "vertical";
            let shipLength = this.ships[0][1];
            let shipIndex = 0;
    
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
                    const canHighlight = this.canHighlight(x, y, shipLength, orientation);
                    this.highlight(x, y, shipLength, orientation, canHighlight)
                })
    
                cell.addEventListener("click", () => {
                    if(this.canHighlight(x, y, shipLength, orientation)) {
                        this.placedShips.push([new Ship(shipLength), y, x, orientation])
                        this.highlight(x, y, shipLength, orientation , true, true)
                        shipIndex++;
                        if(shipIndex >= this.ships.length) {
                            resolve();
                            return;
                        }
                        shipLength = this.ships[shipIndex][1];
                    }      
                })
            }
        })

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
    
    highlight(x, y, shipLength, orientation, canHighlight, isShip = false) {
        if(canHighlight) {
            let xDelta = 0, yDelta = 0;
            orientation === "vertical" ? yDelta++ : xDelta++;
            for(let i = 0; i < shipLength; i++) {
                const currentCell = document.querySelector(`.cell[x-axis="${x + xDelta * i}"][y-axis="${y + yDelta * i}"]`);
                currentCell.style.backgroundColor = "#699bf7";
                if(isShip) currentCell.setAttribute("isShip", "true");
            }
        } else {
            const cell = document.querySelector(`.cell[x-axis="${x}"][y-axis="${y}"]`);
            if(!cell.hasAttribute("isShip")) {
                cell.style.backgroundColor = "#ff8577";
            }
        }   
    }

    removeAll() {
        const body = document.querySelector("body");
        while(body.firstChild) {
            body.firstChild.remove();
        }
    }

}

export default shipPlaceMenu;