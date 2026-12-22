// ==========================================
// Task 1: Access Employee Information
// ==========================================
const company = {
  name: "Tech Solutions",
  employees: {
    emp1: { name: "Ali", role: "Developer", salary: 80000 },
    emp2: { name: "Sara", role: "Designer", salary: 70000 },
  },
};

// Access and log Ali's role from nested employees -> emp1
console.log("Task 1 - Ali's role:", company.employees.emp1.role);

// Access and log Sara's salary from nested employees -> emp2
console.log("Task 1 - Sara's salary:", company.employees.emp2.salary);

// ==========================================
// Task 2: Update Object Property
// ==========================================
const product = {
  id: 101,
  name: "Headphones",
  price: 3500,
};

// Update price property from 3500 to 4000
product.price = 4000;

// Log the updated product object
console.log("Task 2 - Updated product:", product);

// ==========================================
// Task 3: Object with Array
// ==========================================
const student = {
  name: "Ahmed",
  age: 20,
  subjects: ["Math", "Physics", "Computer"],
};

// Log the entire subjects array
console.log("Task 3 - All subjects:", student.subjects);

// Log the second subject (index 1 because arrays are 0-indexed)
console.log("Task 3 - Second subject:", student.subjects[1]);

// ==========================================
// Task 4: Array of Objects
// ==========================================
const students = [
  { name: "Ayesha", marks: 85 },
  { name: "Bilal", marks: 78 },
  { name: "Hina", marks: 92 },
];

// Log the name of the first student (index 0)
console.log("Task 4 - First student name:", students[0].name);

// Log marks of the last student using students.length - 1
console.log(
  "Task 4 - Last student marks:",
  students[students.length - 1].marks,
);

// ==========================================
// Task 5: Nested Object (Real-World Example)
// ==========================================
const user = {
  username: "user123",
  profile: {
    email: "user@mail.com",
    address: {
      city: "Karachi",
      zip: "75000",
    },
  },
};

// Log user's email inside profile
console.log("Task 5 - Email:", user.profile.email);

// Log city name inside profile -> address
console.log("Task 5 - City:", user.profile.address.city);

// ==========================================
// Task 6: Modify Nested Object Value
// ==========================================
const order = {
  orderId: 555,
  delivery: {
    status: "Pending",
    days: 5,
  },
};

// Update delivery status to "Delivered"
order.delivery.status = "Delivered";

// Log the updated order object
console.log("Task 6 - Updated order:", order);

// ==========================================
// Task 7: Object with Array of Objects
// ==========================================
const cart = {
  items: [
    { name: "Shirt", price: 2000 },
    { name: "Shoes", price: 5000 },
  ],
};

// Log price of Shoes (second item in cart.items)
console.log("Task 7 - Shoes price:", cart.items[1].price);

// Change Shirt price (first item in cart.items) to 2200
cart.items[0].price = 2200;

// Log the updated items array
console.log("Task 7 - Updated items array:", cart.items);

// ==========================================
// Task 8: Add New Property
// ==========================================
const mobile = {
  brand: "Samsung",
  model: "S21",
};

// Add a new price property to the mobile object
mobile.price = 95000;

// Log the complete object
console.log("Task 8 - Mobile with price:", mobile);

// ==========================================
// Task 9: Loop Through Object Properties
// ==========================================
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
};

// Use a for...in loop to iterate over keys and log each key and value
for (const key in car) {
  console.log(`Task 9 - ${key}: ${car[key]}`);
}

// ==========================================
// Task 10: Mini Real-World Object
// ==========================================
const menuItem = {
  name: "Burger",
  price: 450,
  available: true,
};

// Log item name and price
console.log(`Task 10 - Item: ${menuItem.name}, Price: ${menuItem.price}`);

// Change availability from true to false
menuItem.available = false;

// Log the updated menuItem object
console.log("Task 10 - Updated menu item:", menuItem);
