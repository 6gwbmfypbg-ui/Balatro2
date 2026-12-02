
export class Joker {

    constructor(name, price, bonusChips, multiplier) {
        this.name = name;
        this.price = price;
        this.bonusChips = bonusChips;
        this.multiplier = multiplier;
    }

    applyEffect(hand, round) {
        const baseScore = hand.calculateBaseScore();

        const bonus = this.bonusChips;
        const finalScore = (baseScore + bonus) * this.multiplier;

        return finalScore;
    }

    getPrice() {
        return this.price;
    }
}
