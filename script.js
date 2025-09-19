'use strict';

const roll = document.querySelector('.btn--roll');
let dice = document.querySelector('.dice');
const hold = document.querySelector('.btn--hold');
const reset = document.querySelector('.btn--new');

let score1 = 0, score2 = 0;
let isPlayerOne = true;
let current = 0;
let isPlaying = true;
let isWinning;


dice.classList.add('hidden');

function showCurrentScore(playerID, number) {
    document.getElementById(playerID).textContent = number;
}

function changeBackground(prev, next) {
    document.querySelector(`.${prev}`).classList.remove('player--active');
    document.querySelector(`.${next}`).classList.add('player--active');
}

function switchPlayer() {
    if (isPlayerOne) {
        changeBackground(`player--0`, `player--1`);
        isPlayerOne = false;
    }
    else {
        changeBackground(`player--1`, `player--0`);
        isPlayerOne = true;
    }

    current = 0;
}

function resetBackground(player) {
    document.querySelector(`.player--${player}`).classList.remove('player--winner');
}

function resetCurrentLabel(lblnumber, text) {
    document.getElementById(`current-lbl-${lblnumber}`).textContent = text;
    // document.querySelector(`#current--${lblnumber}`).classList.add('hidden');
}

roll.addEventListener('click', function () {

    if (!isPlaying) return;

    let num = Math.floor(Math.random() * 6) + 1;

    dice.src = `dice-${num}.png`;
    dice.classList.remove('hidden');

    const playerID = isPlayerOne ? 'current--0' : 'current--1';

    num === 1 ? switchPlayer() : current += num;

    showCurrentScore(playerID, current);

});


hold.addEventListener('click', function () {

    if (!isPlaying) return;

    if (isPlayerOne) {
        score1 += current;
        showCurrentScore('score--0', score1);
        showCurrentScore('current--0', 0);
    }
    else {
        score2 += current;
        showCurrentScore('score--1', score2);
        showCurrentScore('current--1', 0);
    }

    if (score1 >= 100 || score2 >= 100) {
        isPlaying = false;
        if (score1 >= 100) {
            document.querySelector('.player--0').classList.add('player--winner');
            resetCurrentLabel(0, 'WINNER 🎉');
            document.querySelector(`#current--0`).classList.add('hidden');
            isWinning = 0;

        }
        else {
            document.querySelector('.player--1').classList.add('player--winner');
            resetCurrentLabel(1, 'WINNER 🎉');
            document.querySelector(`#current--1`).classList.add('hidden');
            isWinning = 1;
        }
        return;
    }

    switchPlayer();
});


reset.addEventListener('click', function () {

    if (isWinning == null) {

        console.log('wahai');

        if (!isPlayerOne) {
            changeBackground('player--1', 'player--0');
        }
    }
    else {
        resetBackground(isWinning);
        if (!isWinning) {
            resetCurrentLabel(0, 'CURRENT');
            document.querySelector('#current--0').classList.remove('hidden');
        }
        else {
            resetCurrentLabel(1, 'CURRENT');
            document.querySelector('#current--1').classList.remove('hidden');
        }

    }


    isPlaying = true;

    dice.classList.add('hidden');

    score1 = 0;
    score2 = 0;
    current = 0;
    showCurrentScore('current--0', current);
    showCurrentScore('current--1', current);
    showCurrentScore('score--0', score1);
    showCurrentScore('score--1', score2);

    if (!isPlayerOne) {
        switchPlayer();
    }

});