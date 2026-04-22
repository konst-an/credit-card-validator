import { luhnCheck } from '../src/luhn';

test('valid card passes luhn', () => {
    expect(luhnCheck('4532015112830366')).toBe(true);
});

test('invalid card fails luhn', () => {
    expect(luhnCheck('123456789')).toBe(false);
});

test('empty string is invalid', () => {
    expect(luhnCheck('')).toBe(false);
});