const ShoppingCart = require('../src/ShoppingCart');

describe('ShoppingCart', () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart();
  });

  describe('addItem', () => {
    test('should add item when valid item is given', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };
      // Act
      cart.addItem(item);
      // Assert
      expect(cart.items).toEqual([{ ...item, quantity: 1 }]);
    });

    test('should increment quantity when same item is added twice', () => {
      // Arrange
      const item = { name: 'Book', price: 50000 };
      cart.addItem(item);
      // Act
      cart.addItem(item);
      // Assert
      expect(cart.items[0].quantity).toBe(2);
    });

    test.each([
      ['item is null', null, 'Invalid item'],
      ['item has no name', { price: 1000 }, 'Invalid item'],
      ['item has no price', { name: 'X' }, 'Invalid item'],
      [
        'price is negative',
        { name: 'X', price: -1 },
        'Price cannot be negative',
      ],
    ])('should throw error when %s', (_case, item, message) => {
      // Arrange
      const add = () => cart.addItem(item);
      // Act & Assert
      expect(add).toThrow(message);
    });
  });

  describe('removeItem', () => {
    test('should remove item when item exists', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000 });
      // Act
      cart.removeItem('Book');
      // Assert
      expect(cart.items).toHaveLength(0);
    });

    test('should throw error when item does not exist', () => {
      // Arrange
      const remove = () => cart.removeItem('Ghost');
      // Act & Assert
      expect(remove).toThrow('Item not found');
    });
  });

  describe('calculateSubtotal', () => {
    test('should return 0 when cart is empty', () => {
      // Arrange: cart kosong dari beforeEach
      // Act
      const result = cart.calculateSubtotal();
      // Assert
      expect(result).toBe(0);
    });

    test('should sum price times quantity when cart has many items', () => {
      // Arrange
      cart.addItem({ name: 'Book', price: 50000, quantity: 2 });
      cart.addItem({ name: 'Pen', price: 10000 });
      // Act
      const result = cart.calculateSubtotal();
      // Assert
      expect(result).toBe(110000);
    });
  });

  describe('calculateTotal', () => {
    test.each([
      ['no discount and no tax are given', [], 100000],
      ['only discount is given', [0.1], 90000],
      ['discount and tax are given', [0.1, 0.11], 99900],
    ])('should return correct total when %s', (_case, rates, expected) => {
      // Arrange
      cart.addItem({ name: 'Book', price: 100000 });
      // Act
      const result = cart.calculateTotal(...rates);
      // Assert
      expect(result).toBe(expected);
    });

    test.each([
      ['discount is negative', [-0.1], 'Invalid discount rate'],
      ['discount exceeds 1', [1.5], 'Invalid discount rate'],
      ['tax is negative', [0, -0.1], 'Invalid tax rate'],
      ['tax exceeds 1', [0, 1.5], 'Invalid tax rate'],
    ])('should throw error when %s', (_case, rates, message) => {
      // Arrange
      const calculate = () => cart.calculateTotal(...rates);
      // Act & Assert
      expect(calculate).toThrow(message);
    });
  });

  describe('getItemCount', () => {
    test('should return 0 when cart is empty', () => {
      // Arrange: cart kosong dari beforeEach
      // Act
      const result = cart.getItemCount();
      // Assert
      expect(result).toBe(0);
    });

    test('should sum all quantities when cart has many items', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1, quantity: 3 });
      cart.addItem({ name: 'B', price: 1, quantity: 2 });
      // Act
      const result = cart.getItemCount();
      // Assert
      expect(result).toBe(5);
    });
  });

  describe('clear', () => {
    test('should empty the cart when cart has items', () => {
      // Arrange
      cart.addItem({ name: 'A', price: 1 });
      // Act
      cart.clear();
      // Assert
      expect(cart.items).toHaveLength(0);
    });
  });
});
