import Ship from "../js/classes/ship";


test("Expect working constructor", () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
    expect(ship.timesHit).toBe(0);
    expect(ship.sunk).toBe(false);
})

test("Expect hit() to increase timesHit value", () => {
    const ship = new Ship(3);
    ship.hit();
    expect(ship.timesHit).toBe(1);
})

test("Expect isSunk() to work", () => {
    const ship1 = new Ship(3);
    ship1.hit();
    ship1.hit();
    ship1.hit();

    expect(ship1.isSunk()).toBe(true);

    const ship2 = new Ship(3);
    ship2.hit();

    expect(ship2.isSunk()).toBe(false);
})