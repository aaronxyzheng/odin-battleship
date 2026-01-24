import "./styles.css";
import GameBoard from "./js/gameboard";
import { humanPlayer, computerPlayer } from "./js/player";

class App {
    constructor() {
        this.createBoards();
    }

    createBoards() {
        const boards = document.querySelectorAll(".board");
        for(let board of boards) {
            for(let i = 1; i <= 100; i++) {
                const cell = document.createElement("div");
                cell.classList.add("cell");
                board.appendChild(cell);
            }
        }
    }
}

new App();