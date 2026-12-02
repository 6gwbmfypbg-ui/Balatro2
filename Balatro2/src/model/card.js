
export class Card {

    constructor(rank, suit) {
        this.rank = rank;
        this.suit = suit;
        this.selected = false;
        this.chips = this.calculateChips();
    }

    calculateChips() {
        const values = {
            J: 10,
            Q: 10,
            K: 10,
            A: 11
        };

        if (!isNaN(Number(this.rank))) {
            return Number(this.rank);
        }

        return values[this.rank] || 0;
    }

    getChips() {
        return this.chips;
    }

    select() {
        this.selected = true;
    }

    deselect() {
        this.selected = false;
    }
}
