import GameBoard from "../js/gameboard";
import Ship from "../js/ship";

test("Constructor creates a 10x10 gameboard", () => {
    const gameBoard = new GameBoard();

    expect(Array.isArray(gameBoard.board)).toBe(true); // Is Array
    expect(gameBoard.board.length).toBe(10); // 10 Rows;
    expect(gameBoard.board[0].length).toBe(10); // Each row has 10 cells;
    expect(gameBoard.board[0][0]).toBe(null); // Cells start off as null
});

test("Gameboard can place ships (horizontal)", () => {
    const gameBoard = new GameBoard();
    const ship = new Ship(3);

    gameBoard.placeShip(ship, 2, 3, "horizontal");

    expect(gameBoard.board[2][3]).toBe(ship);
    expect(gameBoard.board[2][4]).toBe(ship);
    expect(gameBoard.board[2][5]).toBe(ship);
});

test("Gameboard can place ships (vertical)", () => {
    const gameBoard = new GameBoard();
    const ship = new Ship(3);

    gameBoard.placeShip(ship, 2, 3, "vertical");

    expect(gameBoard.board[2][3]).toBe(ship);
    expect(gameBoard.board[3][3]).toBe(ship);
    expect(gameBoard.board[4][3]).toBe(ship);
});

test("placeShip() returns error if coordiantes are out of range", () => {
    const gameBoard = new GameBoard();
    const ship = new Ship(3);

    expect(() => gameBoard.placeShip(ship, 10, 5, "horizontal")).toThrow();
    expect(() => gameBoard.placeShip(ship, 5, 10, "vertical")).toThrow();
    expect(() => gameBoard.placeShip(ship, -1, 5, "horizontal")).toThrow();
    expect(() => gameBoard.placeShip(ship, 5, -1, "vertical")).toThrow();
});

test("placeShip() returns error if ships end will be out of range", () => {
    const gameBoard = new GameBoard();
    const ship = new Ship(3);
    expect(() => gameBoard.placeShip(ship, 7, 9, "horizontal")).toThrow("Index out of range");
    expect(() => gameBoard.placeShip(ship, 9, 1, "vertical")).toThrow("Index out of range");
})

test("placeShip() returns error if ships overlap", () => {
    // Checks Place Horizontal then Vertical
    const gameBoard1 = new GameBoard();
    const shipHorizontal1 = new Ship(3);
    const shipVertical1 = new Ship(3);

    gameBoard1.placeShip(shipHorizontal1, 2, 2, "horizontal");
    expect(() => gameBoard1.placeShip(shipVertical1, 1, 3, "vertical")).toThrow();

    // Checks Place Vertical then Horizontal
    const gameBoard2 = new GameBoard();
    const shipHorizontal2 = new Ship(3);
    const shipVertical2 = new Ship(3);

    gameBoard2.placeShip(shipVertical2, 1, 3, "vertical")
    expect(() => gameBoard2.placeShip(shipHorizontal2, 2, 2, "horizontal")).toThrow();
});

test("placeShip() returns error if orientation is mistyped", () => {
    const gameBoard = new GameBoard();
    const ship = new Ship(3);

    expect(() => gameBoard.placeShip(ship, 1, 3, "typo")).toThrow();
});
