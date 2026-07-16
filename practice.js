// Month Function
function getMonthNum(month) {
    switch (month) {
        case 1: return "January";
        case 2: return "February";
        case 3: return "March";
        case 4: return "April";
        case 5: return "May";
        case 6: return "June";
        case 7: return "July";
        case 8: return "August";
        case 9: return "September";
        case 10: return "October";
        case 11: return "November";
        case 12: return "December";
        default: return "Invalid Month";
    }
}

console.log(getMonthNum(8));

// Loop
for (let i = 0; i < 5; i++) {
    console.log(`Iteration ${i}`);
}

// Table
function printTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}

printTable(7);

// Q1
function calculateArea(length, width) {
    return length * width;
}
console.log(calculateArea(9, 3));

// Q2
const calculateAreaArrow = (length, width) => length * width;
console.log(calculateAreaArrow(5, 4));

// Q3
function convertCelsiusToFahrenheit(celsius = 0) {
    return (celsius * 9 / 5) + 32;
}
console.log(convertCelsiusToFahrenheit(30));

// Q4
function calculateEMI(principal, rate, months) {
    const emi = (principal + (principal * rate * months / 1200)) / months;
    return emi.toFixed(2);
}
console.log(calculateEMI(100000, 10, 12));

// Q5
const sumAll = (...nums) => nums.reduce((sum, num) => sum + num, 0);
console.log(sumAll(2, 4, 6, 8));

// Q6
function applyDiscount(price, percent) {
    return price - (price * percent / 100);
}
console.log(applyDiscount(1000, 20));

let totalPrice = 1000;

function applyDiscountImpure(percent) {
    totalPrice -= (totalPrice * percent / 100);
    return totalPrice;
}
console.log(applyDiscountImpure(20));

// Q7
const colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
console.log(colors[0], colors[2], colors[colors.length - 1]);

// Q8
function addToCart(cart, item) {
    cart.push(item);
    return cart;
}
console.log(addToCart(["Pen", "Book"], "Eraser"));

// Q9
const temperatures = [28, 32, 35, 29, 31];
const hotDays = temperatures.filter(temp => temp > 30);
console.log(hotDays);

// Q10
const productNames = ["pen", "book", "bag"];
const upperCaseProducts = productNames.map(product => product.toUpperCase());
console.log(upperCaseProducts);

// Q11
let arr = ["A", "B", "C", "D"];
arr.splice(2, 1, "X", "Y");
console.log(arr);

// Q12
const students = ["A", "B", "C", "D", "E", "F", "G"];
const lastThree = students.slice(-3);
console.log(lastThree);
console.log(students);

// Q13
const orders = [
    { id: 1, amount: 500, status: "delivered" },
    { id: 2, amount: 300, status: "pending" },
    { id: 3, amount: 700, status: "delivered" },
    { id: 4, amount: 200, status: "cancelled" }
];

const deliveredIds = orders
    .filter(order => order.status === "delivered")
    .map(order => order.id);

console.log(deliveredIds);

// Q14
function calculateCartTotal(cartItems) {
    return cartItems
        .map(item => item.price * item.qty)
        .reduce((total, value) => total + value, 0);
}

const cartItems = [
    { price: 100, qty: 2 },
    { price: 50, qty: 3 }
];

console.log(calculateCartTotal(cartItems));

// Q15
function removeDuplicates(arr) {
    return arr.filter((item, index) => arr.indexOf(item) === index);
}

console.log(removeDuplicates([1, 2, 2, 3, 1, 4]));

// Q16
function processInventory(products) {
    const availableProducts = products
        .filter(product => product.stock > 0)
        .map(product => ({
            ...product,
            totalValue: product.price * product.stock
        }));

    const grandTotal = availableProducts.reduce(
        (sum, product) => sum + product.totalValue,
        0
    );

    console.log("Grand Total:", grandTotal);

    return availableProducts;
}

const inventoryProducts = [
    { name: "Pen", price: 10, stock: 5 },
    { name: "Book", price: 50, stock: 2 },
    { name: "Bag", price: 200, stock: 1 },
    { name: "Pencil", price: 5, stock: 0 }
];

console.log(processInventory(inventoryProducts));

// Object Q1
const book1 = {
    title: "JavaScript",
    author: "Sumit",
    price: 350
};

console.log(book1.title);
console.log(book1.author);
console.log(book1.price);

// Object Q2
const book = {
    title: "JavaScript",
    author: "Sumit",
    price: 350,

    getSummary() {
        return `${this.title} by ${this.author}`;
    }
};

console.log(book.getSummary());

// Object Q4
function getProperty(obj, key) {
    return obj[key];
}

const Abook = {
    title: "Atomic Habits",
    author: "James Clear",
    price: 499
};

console.log(getProperty(Abook, "title"));
console.log(getProperty(Abook, "author"));
console.log(getProperty(Abook, "price"));

// Object Q5
const student = {
    name: "Sumit",
    address: {
        city: "Pune",
        state: "Maharashtra"
    }
};

console.log(student.address.city);
console.log(student["address"]["city"]);

// Object Q6
const product = {
    id: 101,
    name: "iPhone",
    price: 50000
};

const jsonString = JSON.stringify(product);

console.log(jsonString);
console.log(typeof jsonString);

// Object Q7
const studentJson = '{"name":"Sumit","age":20}';
const obj = JSON.parse(studentJson);
console.log(obj.name);
console.log(obj.age);
console.log(typeof studentJson); 
console.log(typeof obj); 


function createTeam (teamName, ... members) {
console.log('Team ${teamName} has (members.length} members: ${members.join(", ")}');
function getFullInfo(product) {
    return `${product.name} costs ${product.price}`;
}

const product = {
    name: "iPhone",
    price: 140000
};

console.log(getFullInfo(product));

// ES6
const combineLists = (list1, list2) => [...list1, ...list2];

console.log(combineLists([1, 2, 3], [4, 5, 6]));

// ES6
const updateUser = (user, newEmail) => ({
    ...user,
    email: newEmail
});

const user = {
    name: "Sumit",
    age: 22,
    email: "sumitkadam2006@gmail.com"
};

console.log(updateUser(user, "new@example.com"));


var filter = function(arr, fn) {
    let filteredArr = [10,20,30];

    for (let i = 0; i < arr.length; i++) {
        if (fn(arr[i], i)) {
            filteredArr.push(arr[i]);
        }
    }

    return filteredArr;
};