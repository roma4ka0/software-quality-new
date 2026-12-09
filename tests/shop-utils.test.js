import { describe, test, expect } from 'vitest';
import {
  calculateDiscount,
  validateQuantity,
  getShippingCost,
} from '../src/shop-utils.js';

// ---------- calculateDiscount ----------
describe('calculateDiscount', () => {
  // Первый тест из методички
  test('returns 90 for price 100 and discount 10%', () => {
    // Arrange
    const price = 100;
    const percent = 10;

    // Act
    const result = calculateDiscount(price, percent);

    // Assert
    expect(result).toBe(90);
  });

  // Сценарий 1: нижняя граница
  test('returns 100 for price 100 and discount 0%', () => {
    const price = 100;
    const percent = 0;

    const result = calculateDiscount(price, percent);

    expect(result).toBe(100);
  });

  // Сценарий 2: верхняя граница
  test('returns 0 for price 100 and discount 100%', () => {
    const price = 100;
    const percent = 100;

    const result = calculateDiscount(price, percent);

    expect(result).toBe(0);
  });

  // Сценарий 3: отрицательная цена
  test('throws error for negative price', () => {
    const price = -10;
    const percent = 10;

    expect(() => calculateDiscount(price, percent)).toThrow(
      'Price must be a non-negative number'
    );
  });

  // Дополнительное задание: ветка с неверным percent
  test('throws error for discount above 100', () => {
    const price = 100;
    const percent = 101;

    expect(() => calculateDiscount(price, percent)).toThrow(
      'Discount must be between 0 and 100'
    );
  });
});

// ---------- validateQuantity ----------
describe('validateQuantity', () => {
  test.for([
    { quantity: 0, expected: false },
    { quantity: 1, expected: true },
    { quantity: 2, expected: true },
    { quantity: 9, expected: true },
    { quantity: 10, expected: true },
    { quantity: 11, expected: false },
    { quantity: 1.5, expected: false },
  ])('validateQuantity($quantity) returns $expected', ({ quantity, expected }) => {
    expect(validateQuantity(quantity)).toBe(expected);
  });
});

// ---------- getShippingCost ----------
describe('getShippingCost', () => {
  test('returns 100 for total below 1000', () => {
    const total = 999;

    const result = getShippingCost(total);

    expect(result).toBe(100);
  });

  test('returns 0 for total equal to 1000', () => {
    const total = 1000;

    const result = getShippingCost(total);

    expect(result).toBe(0);
  });

  test('throws error for negative total', () => {
    const total = -1;

    expect(() => getShippingCost(total)).toThrow(
      'Total must be a non-negative number'
    );
  });
});