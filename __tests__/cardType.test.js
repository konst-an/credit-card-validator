import { getCardType } from '../src/cardType';

test('visa detected', () => {
    expect(getCardType('4111111111111111')).toBe('visa');
});

test('mastercard detected', () => {
    expect(getCardType('5555555555554444')).toBe('mastercard');
});

test('mir detected', () => {
    expect(getCardType('2200123456789010')).toBe('mir');
});