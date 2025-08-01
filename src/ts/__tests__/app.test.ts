import { Cart, Buyable } from '../Cart';

describe('Cart', () => {
    let cart: Cart;
    
    const item1: Buyable = { 
        id: 1, 
        name: 'Item 1', 
        price: 100 
    };

    const item2: Buyable = {
        id: 2, 
        name: 'Item 2', 
        price: 200 
    };

    beforeEach(() => {
        cart = new Cart();
        cart.add(item1);
        cart.add(item2);
    });

    test('should return total cost without discount', () => {
        expect(cart.getTotalCost()).toBe(300);
    });

    test('should return total cost with discount', () => {
        expect(cart.getTotalCostWithDiscount(10)).toBe(270);
    });

    test('should throw an error for invalid discount', () => {
        expect(() => cart.getTotalCostWithDiscount(-5)).toThrow(
            'Discount must be between 0 and 100.'
        );
        expect(() => cart.getTotalCostWithDiscount(105)).toThrow(
            'Discount must be between 0 and 100.'
        );
    });

    test('should remove item by id', () => {
        cart.removeItemById(1);
        expect(cart.items.length).toBe(1);
        expect(cart.items[0].id).toBe(2);
    });

    test('should throw an error when removing non-existent item', () => {
        expect(() => cart.removeItemById(99)).toThrow(
            'Item with id 99 not found.'
        );
    });
});
