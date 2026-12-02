
export class Hand {

    constructor(maxCards = 8) {
        this.cards = [];
        this.maxCards = maxCards;
        this.maxSelected = 5;
    }

    addCard(card) {
        if (this.cards.length < this.maxCards) {
            this.cards.push(card);
            return true;
        }

        return false;
    }

    removeCard(card) {
        const index = this.cards.indexOf(card);

        if (index !== -1) {
            this.cards.splice(index, 1);
            card.deselect();
            return true;
        }

        return false;
    }

    toggleCard(card) {
        if (!this.cards.includes(card)) {
            return false;
        }

        if (card.selected) {
            card.deselect();
            return true;
        }

        if (this.getSelectedCards().length < this.maxSelected) {
            card.select();
            return true;
        }

        return false;
    }

    getSelectedCards() {
        return this.cards.filter(card => card.selected);
    }

    clearSelection() {
        for (let card of this.cards) {
            card.deselect();
        }
    }

    evaluateCombination() {
        const selected = this.getSelectedCards();

        if (selected.length === 0) {
            return "Sin cartas";
        }

        const ranks = selected.map(card => card.rank);

        const counts = {};

        for (let rank of ranks) {
            counts[rank] = (counts[rank] || 0) + 1;
        }

        const groups = Object.values(counts).sort((a, b) => b - a);

        const suits = selected.map(card => card.suit);

        const isFlush =
            selected.length >= 5 &&
            suits.every(suit => suit === suits[0]);

        const values = selected.map(card => {
            const special = {
                J: 11,
                Q: 12,
                K: 13,
                A: 14
            };

            return special[card.rank] || Number(card.rank);
        }).sort((a, b) => a - b);

        let isStraight = false;

        if (values.length >= 5) {
            for (let i = 0; i <= values.length - 5; i++) {
                const sequence = values.slice(i, i + 5);

                if (new Set(sequence).size === 5 &&
                    sequence[4] - sequence[0] === 4) {
                    isStraight = true;
                }
            }

            if ([2, 3, 4, 5, 14].every(v => values.includes(v))) {
                isStraight = true;
            }
        }

        if (isStraight && isFlush) return "Escalera de color";
        if (groups[0] === 4) return "Póker";
        if (groups[0] === 3 && groups[1] === 2) return "Full house";
        if (isFlush) return "Color";
        if (isStraight) return "Escalera";
        if (groups[0] === 3) return "Trío";
        if (groups[0] === 2 && groups[1] === 2) return "Doble pareja";
        if (groups[0] === 2) return "Pareja";

        return "Carta alta";
    }

    calculateBaseScore() {
        let score = 0;

        for (let card of this.getSelectedCards()) {
            score += card.getChips();
        }

        return score;
    }
}
