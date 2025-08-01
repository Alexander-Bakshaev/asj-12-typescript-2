interface Buyable {
    id: number;
    name: string;
    price: number;
}

class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items];
    }

    getTotalCost(): number {
        return this._items.reduce(
            (total, item) => total + item.price, 0
        );
    }

    getTotalCostWithDiscount(discount: number): number {
        if (discount < 0 || discount > 100) {
            throw new Error(
                'Discount must be between 0 and 100.'
            );
        }
        const total = this.getTotalCost();
        return total - (total * discount) / 100;
    }

    removeItemById(id: number): void {
        const index = this._items.findIndex(item => 
            item.id === id
        );
        if (index === -1) {
            throw new Error(
                `Item with id ${id} not found.`
            );
        }
        this._items.splice(index, 1);
    }
}

export { Cart, Buyable };
