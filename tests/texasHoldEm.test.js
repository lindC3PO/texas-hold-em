const {highestCard, evaluateCard, bestHand} = require('../src/texasHoldEm');


test('high card one hand', () => {
    const hand = ['2h', '3d', '5s', '9c', 'kd'];
    let highCard = highestCard(hand);
    expect(highCard.card).toBe('kd');
    expect(highCard.value).toBe(13);
});

test('card value', () => {
    expect(evaluateCard('2h')).toBe(2);
    expect(evaluateCard('3d')).toBe(3);
});

test('face card value', () => {
    expect(evaluateCard('jd')).toBe(11);
    expect(evaluateCard('qd')).toBe(12);
    expect(evaluateCard('kd')).toBe(13);
    expect(evaluateCard('ad')).toBe(14);
});

test('value is a 10', () => {
    expect(evaluateCard('10d')).toBe(10);
});

// tests below here are main end to end tests

test('compare hands high card', () => {
    const hand1 = ['2h', '3d', '5s', '9c', 'kd'];
    const hand2 = ['2c', '3h', '4s', '8c', 'ah'];

    let actualBestHand = bestHand(hand1, hand2);
    let expectedHand = {
        handType: 'High Card',
        cards: hand2,
        highestCard: {
            card: 'ah',
            value: 14
        }
    };
    expect(actualBestHand).toEqual(expectedHand);
});


test('Compare hands with a pair', () => {
    const hand1 = ['2h', '2d', '5s', '9c', 'kd'];
    const hand2 = ['2c', '3h', '4s', '8c', 'ah'];

    let actualBestHand = bestHand(hand1, hand2);
    let expectedHand = {
        handType: 'Pair',
        cards: hand1,
        pairValue: '2',
        highestCard: {
            card: 'kd',
            value: 13
        }
    };
    expect(actualBestHand).toEqual(expectedHand);
});