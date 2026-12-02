
export class Shop {

    constructor() {
        this.inventory = [];
    }

    refreshInventory(jokers) {
        this.inventory = jokers;
    }

    buyJoker(joker, player) {
        if (player.spendMoney(joker.getPrice())) {
            const added = player.addJoker(joker);

            if (added) {
                this.inventory = this.inventory.filter(
                    item => item !== joker
                );

                return true;
            }

            player.addMoney(joker.getPrice());
        }

        return false;
    }

    sellJoker(joker, player) {
        const removed = player.removeJoker(joker);

        if (removed) {
            player.addMoney(Math.floor(joker.getPrice() / 2));
            return true;
        }

        return false;
    }
}
