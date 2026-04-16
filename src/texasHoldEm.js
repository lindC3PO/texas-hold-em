/**
 * Texas Hold Em
 *
 * poker deck that contains 52 cards
 * each card has a suit - hearts, clubs, spades, diamonds
 * each card has a value ace - king
 * poker hand contains 5 cards
 *  scoring ranked lowest to highest
 *      high card
 *      pair
 *      two pair
 *      three of a kind
 *      straight
 *      flush
 *      full house
 *      four of a kind
 *      straight flush
 *
 *
 *   Compare two poker hands and determine winner
 *      - also announce winning hand
 *
 */
// const querystring = require("node:querystring");
const HIGH_CARD_HAND_TYPE = 'High Card';

function evaluateCard(card) {
    // assign king the value of 13
    // if evaluateCard = 2-9, the value is face value
    // if the evaluateCard = k, the value is 13\
    let cardValue = card.slice(0, 1);

    if (isNaN(cardValue)) {
        switch (cardValue) {
            case 'j':
                return 11;
            case 'q':
                return 12;
            case 'k':
                return 13;
            case 'a':
                return 14;
        }

    } else if (cardValue === '1') {
        return 10;
    } else {
        return Number(cardValue);
    }
}

function highestCard(hand) {
    let highestValue = -1;
    let highestCard;
    for (let i = 0; i < hand.length; i++) {
       let currentValue = evaluateCard(hand[i]);

        if (currentValue > highestValue) {
            highestValue = currentValue;
            highestCard = hand[i];
        }
    }

    return {card: highestCard, value: highestValue};
}

function determineBestHand(rawHand) {
    return {
        highestCard: highestCard(rawHand),
        handType: HIGH_CARD_HAND_TYPE,
        cards: rawHand
    };
}

function findBestHandWhenBothAreHighCard(bestHand1, bestHand2) {
    if (bestHand1.highestCard.value > bestHand2.highestCard.value) {
        return bestHand1;
    } else {
        return bestHand2;
    }
}

function bestHand(hand1, hand2) {
    let bestHand1 = determineBestHand(hand1);
    let bestHand2 = determineBestHand(hand2);

    if (bestHand1.handType === HIGH_CARD_HAND_TYPE && bestHand2.handType === HIGH_CARD_HAND_TYPE) {
        return findBestHandWhenBothAreHighCard(bestHand1, bestHand2);
    }

    throw 'unknown hand type bro idk';
}

module.exports = {
    highestCard, evaluateCard, bestHand
}