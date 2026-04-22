export function getCardType(number) {
    const n = number.replace(/\D/g, '');

    if (/^4/.test(n)) return 'visa';

    if (
        /^5[1-5]/.test(n) ||
        /^2(2[2-9]|[3-6]|7[01]|720)/.test(n)
    ) {
        return 'mastercard';
    }

    if (/^220[0-4]/.test(n)) return 'mir';

    return 'unknown';
}