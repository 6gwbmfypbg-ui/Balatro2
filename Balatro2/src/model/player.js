
import { Hand } from "./hand.js";

export class Player {

    constructor(name) {
        this.name = name;
        this.money = 10;
        this.score = 0;
        this.hand = new Hand();
        this.jokers = [];
    }

    addMoney(amount) {
        this.money += amount;
    }

    spendMoney(amount) {
        if (this.money >= amount) {
            this.money -= amount;
            return true;
        }

        return false;
    }

    addJoker(joker) {
        if (this.jokers.length < 5) {
            this.jokers.push(joker);
            return true;
        }

        return false;
    }

    removeJoker(joker) {
        const index = this.jokers.indexOf(joker);

        if (index !== -1) {
            this.jokers.splice(index, 1);
            return true;
        }

        return false;
    }
}
