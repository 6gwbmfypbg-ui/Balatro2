
import { Card } from "./card.js";

export class Deck {

    constructor() {
        this.cards = [];
        this.createDeck();
    }

    createDeck() {
        const suits = ["Hearts", "Diamonds", "Clubs", "Spades"];
        const ranks = [
            "2", "3", "4", "5", "6", "7",
            "8", "9", "10", "J", "Q", "K", "A"
        ];

        this.cards = [];

        for (let suit of suits) {
            for (let rank of ranks) {
                const card = new Card(rank, suit);
                this.cards.push(card);
            }
        }
    }

    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            const temp = this.cards[i];
            this.cards[i] = this.cards[j];
            this.cards[j] = temp;
        }
    }

    drawCard() {
        return this.cards.pop();
    }

    drawCards(quantity) {
        const drawnCards = [];

        for (let i = 0; i < quantity; i++) {
            if (this.cards.length > 0) {
                drawnCards.push(this.drawCard());
            }
        }

        return drawnCards;
    }

    resetDeck() {
        this.createDeck();
        this.shuffle();
    }
}
