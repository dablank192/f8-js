//1.1

// function square(x) {
//   return x * x;
// }

// function sum(a, b) {
//   return a + b;
// }

// function createUser(name, age) {
//   return { name: name, age: age };
// }

// function sayHello() {
//   console.log("Hello!");
// }

const square = x => x * x;
const sum = (a, b) => a + b;
const createUser = (name, age) => {
    return{
        name: name,
        age: age
    };
} 
const sayHello = () => {
    console.log("Hello!");
}


square(2);
sum(1, 1);
const user = createUser("quang", 23);
sayHello();

console.log(user.name);



//1.2

const products = [
  { name: "Áo thun", price: 150000, category: "thời trang" },
  { name: "Tai nghe", price: 450000, category: "điện tử" },
  { name: "Quần jean", price: 350000, category: "thời trang" },
  { name: "Chuột không dây", price: 250000, category: "điện tử" },
];


const getNames = (products) => {
    return products.map(t => t.name);
}
const getByCategory = (products, category) => {
    return products.filter(t => t.category == category);
}
const getTotalPrice = (products) => {
    let totalPrice = 0;
    
    const prices = products.map(t => t.price);

    prices.forEach(t => {
        totalPrice += t;
    });

    return totalPrice;
}

const applyDiscount = (products, percent) => {
    const prices = products.map(t => t.price);

    const newPrices = prices.map(t => 
        t * (1 - percent/100)
    );

    return newPrices;
}



//1.3

const person = {
  name: "Minh",
  greet() {
    console.log("Xin chào, mình là " + this.name);
  },
  greetLater: function () {
    setTimeout( () =>  {
      console.log("Xin chào, mình là " + this.name);
    }, 1000);
  },
};

person.greet();
person.greetLater();


