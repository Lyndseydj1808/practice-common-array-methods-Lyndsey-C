//Task 1: Create the order system
let orders = [
    ["Latte", "Tea", "Espresso"],
    ["Croissant", "Muffin", "Bagel"]
]

//Task 2:  Log the number of drinks and number of pastries by using .length on each row
let drinks = orders[0].length;
console.log("Number of drinks:", drinks);
let pastries = orders[1].length;
console.log("Number of pastries:", pastries);

//Task 3: Access orders using bracket notation
let drink1 = orders[0][0];
let pastry1 = orders[1][0];
console.log("Combo 1:", drink1, "+", pastry1);

let drink2 = orders[0][1];
let pastry2 = orders[1][1];
console.log("Combo 2:", drink2, "+", pastry2);

let drink3 = orders[0][2];
let pastry3 = orders[1][2];
console.log("Combo 3:", drink3, "+", pastry3);

//Task 4/5: Access Orders Dynamically with Variables
for (let i = 0; i < orders[0].length; i++) {
    console.log("Drink:", orders[0][i]);
}

//Task 6: Add a New Order and Track Length
let newOrder = orders[0].push("Flat white");
console.log(orders[0]);
console.log("Updated number of drinks:", newOrder);

let newDrinkList = 0;
let newDrink = orders[0].length - 1;
console.log("New drink:", orders[newDrinkList][newDrink]);