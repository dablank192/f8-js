const prices = [120, 45, 300, 80, 15, 250, 60];


const mapPrices = prices.map((price) => {
    return price * 0,1;
});

const filterPrice = prices.map((price) => price >= 100);

const reducePrice = prices.reduce((total, price) => {

    return total + price;
}, 0);

const below50 = prices.find((price) => price < 50);

const above200 = prices.findIndex((price) => price > 200);

const isAbove500 = prices.some((price) => price > 500);

const isAbove10 = prices.every((price) => price > 10);

const is80 = prices.includes((price) => price == 80);

const sortedPrices = [...prices].sort((a, b) => a - b);

const priceText = prices.join(" - ");
