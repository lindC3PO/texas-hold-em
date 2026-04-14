const { highestCard, evaluateCard, bestHand } = require('../src/texasHoldEm');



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

test('compare hands high card', () => {
    const hand1 = ['2h', '3d', '5s', '9c', 'kd'];
    const hand2 = ['2c', '3h', '4s', '8c', 'ah'];

    let actualBestHand = bestHand(hand1, hand2);
    expect(actualBestHand.handType).toBe('High Card');
    expect(actualBestHand.cards).toBe(hand2);
    expect(actualBestHand.highestCard).toBe('ah');
});


// let animal = {
//     name: 'duck',
//     color: 'yellow'
// };
//
// let animal2 = {
//     name: 'frog',
//     color: 'green'
// };
//
// let animals = [animal, animal2];
// for (let i = 0; i < animals.length; i++) {
//     console.log('The ' + animals[i].name + ' is ' + animals[i].color );
// }


