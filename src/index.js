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
        this.turn = 1;
    }

    async run() {
        await this.playerOne.setShipPosition();
        this.playerTwo.setShipPosition();

        this.p1Board = this.playerOne.gameBoard.createDOM();
        this.p2Board = this.playerTwo.gameBoard.createEmptyDOM();

        setupGameUI(this.p1Board, this.p2Board);
        while(!this.gameOver) {
            if(this.turn === 1) {
                await this.playerOne.makeMove(this.playerTwo, this.p2Board)
                this.turn = 2;
            } else {
                this.playerTwo.makeMove();
                this.turn = 1;
            }
        }

    }
}

const app = new App();
await app.run();
