import "./styles.css";
import { humanPlayer, computerPlayer } from "./js/classes/player";
import setupGameUI from "./js/dom/gameUI";


class App {
    constructor() {
        this.playerOne = new humanPlayer();
        this.playerTwo = new computerPlayer();

        this.p1Board = null;
        this.p2Board = null;

        this.gameOver = false;
        this.winner = null;
        this.turn = 1;
    }

    async run() {
        await this.playerOne.setShipPosition();
        this.playerTwo.setShipPosition();

        this.p1Board = this.playerOne.gameBoard.createDOM();
        this.p2Board = this.playerTwo.gameBoard.createEmptyDOM();

        setupGameUI(this.p1Board, this.p2Board);
        while(!this.gameOver) {
            await this.move();
            this.checkGameOver();
        }

        alert("Game Over")

    }

    async move() {
        if(this.turn === 1) {
            await this.playerOne.makeMove(this.playerTwo, this.p2Board)
        } else {
            await this.playerTwo.makeMove(this.playerOne, this.p1Board);
        }

        this.turn = 1 - this.turn // Flips this.turn between 0 and 1
    }

    checkGameOver() {
        if(this.playerOne.gameBoard.allShipsSunk()) {
            this.winner = this.playerOne;
            this.gameOver = true;
        } else if(this.playerTwo.gameBoard.allShipsSunk()) {
            this.winner = this.playerTwo;
            this.gameOver = true;
        }
    }


}

const app = new App();
await app.run();
