export function luhnCheck(number) {
    const digits = number.replace(/\D/g, '');

    if (!digits.length) {
        return false;
    }

    const nums = digits.split('').map(Number);

    let sum = 0;
    const parity = nums.length % 2;

    for (let i = 0; i < nums.length; i++) {
        let digit = nums[i];

        if (i % 2 === parity) {
            digit *= 2;

            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
    }

    return sum % 10 === 0;
}