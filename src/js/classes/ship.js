class Ship {
    constructor(length) {
        if (length === undefined) throw new Error("Ship expects a size");
        this.length = length;
        this.timesHit = 0;
        this.sunk = false;
    }

    hit() {
        this.timesHit++;
    }

    isSunk() {
        if (this.timesHit > this.length)
            throw new Error("Ship has been hit more times then length. This shouldn't be possible.");
        if (this.timesHit === this.length) return true;
        return false;
    }
}

export default Ship;
