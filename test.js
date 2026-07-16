function getFullInfo(product) {
    return `${product.name} costs ${product.price}`;
}

const product = {
    name: "iPhone",
    price: 140000
};

console.log(getFullInfo(product));

// ES6 Spread Operator
const combineLists = (list1, list2) => [...list1, ...list2];
console.log(combineLists([1, 2, 3], [4, 5, 6]));

// ES6 Object Spread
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

// ES6 Optional Chaining + Nullish Coalescing
const getCity = (user) => user?.address?.city ?? "Unknown";

const user1 = {
    name: "Sumit",
    address: {
        city: "Pune"
    }
};

console.log(getCity(user1));

//6
const average = (...nums) => {
    const total = nums.reduce((sum, num) => sum + num, 0);
    return total / nums.length;
};

console.log(average(4, 8, 12)); 

//7
const user2 = {
  name: "Sumit",
  email: "sumit@gmail.com",
  age: 22,
  city: "Pune"
};

const { email, ...otherInfo } = user2;

console.log(email);
console.log(otherInfo);

//9
const order = {
  customer: {
    name: "Sumit",
    address: {
      city: "Pune"
    }
  },
  items: [
    {
      name: "Laptop",
      price: 50000
    }
  ]
};
const {
  customer: {
    name,
    address: { city }
  },
  items: [{ name: itemName }]
} = order;
console.log(name);
console.log(city);
console.log(itemName);

//8
const mergeSettings = (defaults, overrides) => ({
  ...defaults,
  ...overrides
});

console.log(
  mergeSettings(
    { a: 1, b: 2 },
    { b: 99 }
  )
);

//10
const cart = [
  { name: "Laptop", qty: 1, price: 50000 },
  { name: "Mouse", qty: 2, price: 500 }
];

const receipt = `
Receipt
${cart
  .map(item => `${item.name} x ${item.qty} = ₹${item.qty * item.price}`)
  .join("\n")}
Total = ₹${cart.reduce((sum, item) => sum + item.qty * item.price, 0)}
`;

console.log(receipt);

//11
const user3 = {
  name: "Sumit"
};

const emailNotifications =
  user3?.settings?.notifications?.email ?? true;

console.log(emailNotifications);

//12

const person1 = {
  name: "Sumit",

  showName() {
    setTimeout(function () {
      console.log("Broken:", this.name);
    }, 1000);
  }
};

person1.showName();

const person2 = {
  name: "Sumit",

  showName() {
    setTimeout(() => {
      console.log("Fixed:", this.name);
    }, 2000);
  }
};

person2.showName();

//14

const getReport = (student = {}) => {
  const { name = "Unknown", scores = [] } = student;

  const total = scores.reduce((sum, score) => sum + score, 0);
  const average = scores.length ? total / scores.length : 0;

  return `Name: ${name}
Total: ${total}
Average: ${average}`;
};

const student = {
  name: "Sumit",
  scores: [80, 90, 100]
};

console.log(getReport(student));

//b1

const makeFullName = (first, last) => `${first} ${last}`;
console.log(makeFullName("Sumit", "Kadam"));

//b2
const arr = Array.from({ length: 5 }, (_, i) => i * 2);

console.log(arr);

//b3
const getValue = (obj, key) => obj?.[key] ?? "N/A";

const person = {
  name: "Sumit",
  age: 22
};

console.log(getValue(person, "name"));
console.log(getValue(person, "city"));

//b4

const clone = (obj) => ({ ...obj });

const person3 = {
  name: "Sumit",
  age: 22
};
console.log(clone(person3));

//b5
const logAll = (items) => {
  items.forEach(({ name, price }) => {
    console.log(`${name}: ${price}`);
  });
};

const items = [
  { name: "Laptop", price: 50000 },
  { name: "Mouse", price: 1000 }
];

logAll(items);

//c1

const student98 = {
  name: "Sumit Kadam",
  scores: {
    java: 59,
    ees: 78,
    dcn: 66,
    mic: 71
  },
  contact: {
    email: "sumitkadam20006@gmail.com"
  },
  address: {
    city: " Raykarmala,Dhayari,Pune"
  }
};
const generateReportCard = ({
  name,
  scores: { java,dcn,mic,ees },
  contact: { email },
  address: { city } = {}
}) => {
  return `
 STUDENT REPORT CARD 
Name      : ${name}
JAVA     : ${java}
DCN   : ${dcn}
MIC   : ${mic}
EES   : ${ees}
Email     : ${email ?? "Not Available"}
City      : ${city ?? "Not Available"}
Average   : ${((java + dcn + mic + ees) / 4).toFixed(2)}
`;
};
console.log(generateReportCard(student98));

//Day 22 homework

// Q1 - delay(ms) using Promise and async/await

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function testDelay() {
    console.log("Before");
    await delay(1000); 
    console.log("After");
}

testDelay();

// Q2 - Output Order

console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

console.log("3");

Promise.resolve().then(() => {
    console.log("4");
});


// Q3 - Promise with .then()

function loadData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data Loaded");
        }, 2000);
    });
}

console.log("Loading...");

loadData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });

    // Q4 - Promise using async/await

function loadData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data Loaded");
        }, 2000);
    });
}

async function getData() {
    console.log("Loading...");
    const result = await loadData();
    console.log(result);
}

getData();

// Q5 - Promise Reject Example

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Network Error");
        }, 1000);
    });
}

console.log("Fetching Data...");

fetchData()
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

    // Q6 - async/await with try...catch

function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject("Network Error");
        }, 1000);
    });
}

async function getData() {
    try {
        const result = await fetchData();
        console.log(result);
    } catch (error) {
        console.log("Error:", error);
    }
}

getData();

// Q7 - Promise Chaining (Nested .then())

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Rahul" });
        }, 1000);
    });
}

function getOrders(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Order101", "Order102"]);
        }, 1000);
    });
}

function getOrderDetails(orderId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                orderId: orderId,
                status: "Delivered"
            });
        }, 1000);
    });
}

getUser()
    .then((user) => {
        console.log("User:", user);

        return getOrders(user.id);
    })
    .then((orders) => {
        console.log("Orders:", orders);

        return getOrderDetails(orders[0]);
    })
    .then((details) => {
        console.log("Order Details:", details);
    })
    .catch((error) => {
        console.log(error);
    });


    // Q8 - Async/Await Example

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: 1, name: "Rahul" }), 1000);
    });
}

function getOrders(userId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Order101", "Order102"]), 1000);
    });
}

function getOrderDetails(orderId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ orderId, status: "Delivered" }), 1000);
    });
}

async function fetchData() {
    try {
        const user = await getUser();
        console.log("User:", user);

        const orders = await getOrders(user.id);
        console.log("Orders:", orders);

        const details = await getOrderDetails(orders[0]);
        console.log("Order Details:", details);
    } catch (error) {
        console.log(error);
    }
}

fetchData();

// Q9 - Promise.all()

const p10 = new Promise(resolve => setTimeout(() => resolve("HTML"), 1000));
const p20 = new Promise(resolve => setTimeout(() => resolve("CSS"), 2000));
const p30 = new Promise(resolve => setTimeout(() => resolve("JavaScript"), 3000));

Promise.all([p10, p20, p30])
.then(result => {
    console.log(result);
})
.catch(error => {
    console.log(error);
});

// Q10 - Promise.allSettled()

const p1 = Promise.resolve("Success");
const p2 = Promise.reject("Failed");
const p3 = Promise.resolve("Completed");

Promise.allSettled([p1, p2, p3])
.then(result => {
    console.log(result);
});


// Q11 - Promise.race()

const fast = new Promise(resolve =>
    setTimeout(() => resolve("Fast Promise"), 1000)
);

const slow = new Promise(resolve =>
    setTimeout(() => resolve("Slow Promise"), 3000)
);

Promise.race([fast, slow])
.then(result => {
    console.log(result);
});


// Q12 - Retry Logic
let retryCount = 0;

function retryFetch() {
    return new Promise((resolve, reject) => {
        retryCount++;

        if (retryCount < 3) {
            reject("Failed");
        } else {
            resolve("Success");
        }
    });
}

async function retry() {
    for (let i = 1; i <= 3; i++) {
        try {
            const result = await retryFetch();
            console.log(result);
            return;
        } catch (error) {
            console.log(`Attempt ${i}: ${error}`);
        }
    }
}

retry();

// Q13

function task(name, time) {
    return new Promise(resolve => {
        setTimeout(() => resolve(name), time);
    });
}

// Sequential
async function sequential() {
    console.time("Sequential");

    console.log(await task("Task1", 1000));
    console.log(await task("Task2", 1000));
    console.log(await task("Task3", 1000));

    console.timeEnd("Sequential");
}

// Parallel
async function parallel() {
    console.time("Parallel");

    const result = await Promise.all([
        task("Task1", 1000),
        task("Task2", 1000),
        task("Task3", 1000)
    ]);

    console.log(result);

    console.timeEnd("Parallel");
}

sequential().then(parallel);

// Q14 - Waterfall

const tasks = [
    () => Promise.resolve("Step 1"),
    () => Promise.resolve("Step 2"),
    () => Promise.resolve("Step 3")
];

tasks.reduce((promise, task) => {
    return promise.then(() =>
        task().then(result => console.log(result))
    );
}, Promise.resolve());

// Q15 - MERN Login Simulation

function login() {
    return new Promise(resolve => {
        setTimeout(() => resolve("User Logged In"), 1000);
    });
}

function getProfile() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Profile Loaded"), 1000);
    });
}

function getDashboard() {
    return new Promise(resolve => {
        setTimeout(() => resolve("Dashboard Loaded"), 1000);
    });
}

async function startApp() {
    try {
        const loginResult = await login();
        console.log(loginResult);

        const profile = await getProfile();
        console.log(profile);

        const dashboard = await getDashboard();
        console.log(dashboard);
    } catch (error) {
        console.log(error);
    }
}

startApp();


// B1

function fakeAPI(data, delay, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject("API Failed");
            } else {
                resolve(data);
            }
        }, delay);
    });
}

// Using then/catch

fakeAPI("Hello",1000)
.then(res=>console.log(res))
.catch(err=>console.log(err));

// Using async/await

async function demo() {
    try{
        const result=await fakeAPI("Async Hello",1000);
        console.log(result);
    }
    catch(err){
        console.log(err);
    }
}

demo();

// Using Promise.all

Promise.all([
    fakeAPI("Student",1000),
    fakeAPI("Marks",1500),
    fakeAPI("Attendance",1200)
])
.then(res=>console.log(res))
.catch(err=>console.log(err));

// B2

function fakeStudent(id){
    return new Promise(resolve=>{
        setTimeout(()=>{
            resolve({
                id:id,
                name:"Student"+id,
                marks:Math.floor(Math.random()*100)
            });
        },1000);
    });
}

async function processStudentResults(studentIds){

    const students=await Promise.all(
        studentIds.map(id=>fakeStudent(id))
    );

    const passed=students
    .filter(student=>student.marks>75)
    .sort((a,b)=>a.name.localeCompare(b.name));

    console.log(passed);
}

processStudentResults([1,2,3,4]);

//day 23
async function loadUsers() {
    let isLoading = true;
    try {
        console.log("Fetching users...");
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error(`Server returned ${response.status}: ${response.statusText}`);
        }
        const users = await response.json();
        console.log(`Got ${users.length} users`);
        return users;
    } catch (error) {
        if (error instanceof TypeError) {
            console.error("Network error: Are you offline?");
        } else {
            console.error(`Error: ${error.message}`);
        }
        return [];
    } finally {
        isLoading = false;
        console.log("Done loading (spinner hidden)");
    }
}
loadUsers().then(users => console.log(users));

var filter = function(arr, fn) {
    let filteredArr = [10,20,30];

    for (let i = 0; i < arr.length; i++) {
        if (fn(arr[i], i)) {
            filteredArr.push(arr[i]);
        }
    }

    return filteredArr;
};