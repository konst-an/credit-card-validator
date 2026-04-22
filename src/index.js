import './style.css';

import { luhnCheck } from './luhn';
import { getCardType } from './cardType';

import visa from './img/visa.png';
import mastercard from './img/mastercard.png';
import mir from './img/mir.png';

document.getElementById('visa').src = visa;
document.getElementById('mastercard').src = mastercard;
document.getElementById('mir').src = mir;

const input = document.getElementById('card');
const button = document.getElementById('check');
const result = document.getElementById('result');


button.addEventListener('click', () => {
    const value = input.value.trim();

    if (!value) {
        result.textContent = 'Enter card number';
        return;
    }

    const isValid = luhnCheck(value);
    const type = getCardType(value);

    if (!isValid) {
        result.textContent = 'Invalid card number';
        return;
    }

    result.textContent = `Valid card (${type})`;
});