import "./styles.css";
import { humanPlayer, computerPlayer } from "./js/classes/player";
import shipPlaceMenu from "./js/dom/shipPlacing";

class App {
    constructor() {
        this.player1 = new humanPlayer();
        this.player2 = new computerPlayer();
        // const user =
        this.player1.setShipPosition();
        this.player2.setShipPosition();
        console.log(this.player2.gameBoard);
    }
}

new App();
