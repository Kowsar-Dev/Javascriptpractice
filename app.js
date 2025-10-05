


// //---------loop start -----//


// let scores = [34, 56, 83, 21, 67];
// let total = 0;

// for (let score = 0; score < scores.length; score++) {
//   total += scores[score];
// }

// let avarage = total / scores.length;

// // console.log("total :", total, "Avarage :", avarage);

// let cartPrices = [13.55, 20, 5.21, 6, 7.8];
// let pricesTotal = 0;
// let subtotal = 0;
// let tax = 8;

// for (let price = 0; price < cartPrices.length; price++) {
//   pricesTotal += cartPrices[price];
// }

// let totals = pricesTotal.toFixed(2);

// tax *= totals / 100;
// subtotal = totals - tax;
// console.log(totals, tax.toFixed(2), subtotal.toFixed(2));

// // let numbers = [2, 7];

// // for (let num1 = 1; num1 <= 2; num1++) {
// //   for (let num2 = 0; num2 < numbers.length; num2++) {
// //     let sum = num1 + numbers[num2];

// //     console.log(sum);
// //   }
// // }


// let num2 = 7;

// for (let num1 = 1; num1 <= 10; num1++) {
//   let sum = num1 * num2;
//   console.log(num1, "*", num2, "=", sum);
// }

// // let date = new Date();
// // console.log(date.getSeconds());
// // console.log(date.getDay());

// // console.log(Math.PI);


// // let min = 10;
// // let max = 30;
// // function myRandomNumber (min ,max){
// //    return Math.floor(Math.random()*(max-min+1));
// // }
// // console.log(myRandomNumber(min ,max));



// let uppercase = 0;
// let lowercase = 0;
// let numbercount = 0;
// let spcialcount = 0;
// let password = "Ae@#&&276";

// for  (let pass = 0; pass<password.length ;pass++){
//        let char = password[pass];
//        if(char>="A" && char <= "Z"){
//         uppercase++
//        }
//        else if (char>="a" && char <= "z" ){
//         lowercase++
//        }
//        else if(char>="0" && char <= "9"){
//         numbercount++
//        }
//       else{
//         spcialcount++
//       }
// }
//       let strength = "";
//       if(uppercase>0 && lowercase>0 && numbercount>0 && spcialcount >0 && password.length>=12 ){
//         strength = "very strong" ;
//       }
//       else if(uppercase>0 && lowercase>0 && numbercount>0 || spcialcount >0 && uppercase>0 && lowercase>0 || password.length>=10){
//         strength = "strong" ;
//       }
//       else if(password.length >=8){
//         strength = "medium" ;
//       }
//       else{
//         strength = "weak" ;
//       }

//  console.log(strength)

// const attendance = ["present","absent","present","late","present" ]
// let present = 0;
// let absent = 0;
// let late = 0;


// for (let day = 0 ; day<attendance.length ; day++){
   
//   if(attendance[day] === "present"){
//     present ++;
//   }
//   else if(attendance[day] === "absent"){
//     absent++;
//   }
//   else {
//     late++
//   }
// }

// let attended = present+late
// let totaldays = attendance.length
// let attendancePersent = (attended/totaldays )*100

// console.log("present", present);
// console.log("absent" ,absent);
// console.log("late", late);
// console.log("attended" ,attended);
// console.log(attendancePersent,"%");


// const celsius = [0,11,23,1,24];

// for (let cel = 0 ; cel <celsius.length; cel++){

//     let c = celsius[cel];
//     let f = (c*9/5)+32 ;
//     console.log(`${c} C = ${f} F `)
// }



// let quantities = [5, 0, 12, 3, 0, 8];
// let outOfStock = 0;
// let lowStock = 0;
// let inStock = 0;

// for(let i = 0 ; i<quantities.length; i++){
//   let product = quantities[i];
//   if(product<=0){
//      outOfStock++ ;
//   }
//   else if(product >=1 && product <= 5){
//     lowStock++;

//   }
//   else{
//     inStock++;
//   }
// }

// console.log(` Out of Stock : ${outOfStock} , Low Stock : ${lowStock} IN Stock : ${inStock}`)



// let balance = 50000;

// let withdrawal = [500,400,900,300,200,0];

// for (let i = 0; i< withdrawal.length ; i++){
//     let withdraw = withdrawal[i];
//     if(withdraw===0 ){
//       console.log(balance)
//     }
//     else if(withdraw>balance){
//       console.log("insufficient balance")
//     }
//     else{
//       balance -=withdraw
//       console.log("withdraw :",withdraw ,"Remaining balance :",balance)

//     }

// }
// if(balance===0){
//   console.log("Account empty")
// }



// let guess = 20;
// let attempt = 0;

// for (let attempt = 1; attempt <= 5; attempt++) {
//   let randomNumber = Math.floor(Math.random() * 50) + 1;
//    console.log(`Random attempt ${attempt}: ${randomNumber}`);
//   if(randomNumber >=20 && randomNumber <=50 ){
//     if( guess === randomNumber ){
//            console.log("Correct!")
//            break;
//     }
//     console.log("Too High")
//   }
//    else if(randomNumber >=1 && randomNumber <=19){
//     console.log("Too low")
//   }
//   else  {
   
  
// } 
 
// }

// let streak = 0;
// let totalRolls = 0;
 
// for( ;;){
//   let roll = Math.floor(Math.random() * 6) + 1;
//   totalRolls++;
//   if (roll === 6){
//     streak++;
//   }
//   else{
//     streak++;
//   }
 
// console.log("Roll:", roll, "Current streak:", streak);
 
//     if (streak === 3) {
//         console.log("Success!");
//         break;
//     }
 
//   }

// // let week = 0
// // let weeklySaving = 25;
// // let goal = 500;
// // let totalSaved =0;
// // ;
 
// // for (; totalSaved < goal; week++) {
// //   totalSaved += weeklySaving;
// //   console.log(`Week ${week + 1}: Saved $${weeklySaving}, Total: $${totalSaved}`);
 
 
// // }
 
// // console.log(`Goal reached in ${week} weeks!`);



// // / 1. Student Grade Analyzer

 
 
// let student = [
//  { name: "Alice", score: 88, class: "Math" },
//  { name: "Bob", score: 52, class: "Math" },
//  { name: "Charlie", score: 95, class: "Math" },
//  { name: "Diana", score: 71, class: "Math" }
//  ]
 
 
//  let total1 = 0;
 
//  student.forEach(student => {
//      total1 += student.score;
 
//      if (student.score >= 90) student.grade = 'A';
//      else if (student.score >= 80 ) student.grade = 'B';
//      else if (student.score >= 70) student.grade = 'C';
//      else student.grade = 'Fail';
 
//      console.log(`${student.name} scored ${student.score} grade ${student.grade}`);
     
//  });
 
//  let average = total1 / student.length;
//  console.log("class average:", average);
 
 
//  let passCount = 0;
 
//  for (let i = 0; i < student.length; i++) {
//   if (student [i].score >= 95) {
//     passCount++;
//   }
 
//  }
 
//  console.log("student :", passCount);
 
 
// //   2. Check product stock levels and list low-stock items.

 
// let products =  [
//       { id: 101, name: "Laptop", price: 1200, stock: 5 },
//       { id: 102, name: "Mouse", price: 25, stock: 0 },
//       { id: 103, name: "Keyboard", price: 75, stock: 12 },
//       { id: 104, name: "Monitor", price: 300, stock: 1 }
//     ]
 
// products.forEach(product => {
//     console.log(`products : ${product.name} stock : ${product.stock}`);
   
   
   
   
//     if (product.stock === 0) {
//     console.log("out of stock!");
 
//   }
 
//     else if (product.stock < 5) {
//     console.log("low of stock!");
 
//   }
       
// });
 
// console.log("\n--- Finding first product with stock < 2 ---");

// let i = 0;
// while (i < products.length) {
//   if (products[i].stock < 2) {
//     console.log(`Found: ${products[i].name} (Stock: ${products[i].stock})`);
//     break; // stop loop once found
//   }
//   i++;
// }
 
 
 
// // 3. User Profile Filter

 
 
// let users = [
//   { name: "Ella", age: 24, isActive: true },
//   { name: "Frank", age: 35, isActive: true },
//   { name: "Grace", age: 29, isActive: false },
//   { name: "Henry", age: 41, isActive: true }
// ];
 
// let filteredNames = [];
 
// users.forEach(user => {
//    if (user.isActive && user.age < 45) {
//      filteredNames.push(user.name);  
//    }
// });
 
// for (let i = 0; i < filteredNames.length; i++) {
//   console.log(filteredNames[i]);
// }
 
 
// // 4. Recipe Ingredient Calculator

 
// let recipe = {
//   recipeName: "Pancakes",
//   servings: 4,
//   ingredients: [
//     { name: "Flour", quantity: 200, unit: "g", onHand: 150 },
//     { name: "Milk", quantity: 300, unit: "ml", onHand: 500 },
//     { name: "Egg", quantity: 2, unit: "count", onHand: 1 }
//   ]
// };
 
// for (let i = 0; i < recipe.ingredients.length; i++) {
//   let ingredient = recipe.ingredients[i];
 
//   if (ingredient.onHand < ingredient.quantity) {
//     console.log(` ${ingredient.name} is missing! Needed: ${ingredient.quantity}${ingredient.unit}, You have: ${ingredient.onHand}${ingredient.unit}`);
//   } else {
//     console.log(` ${ingredient.name} is enough.`);
//   }
// }
 
 
// console.log("\nAll ingredients for recipe:");
 
// recipe.ingredients.forEach(ingredient => {
//   console.log(`${ingredient.name}: ${ingredient.quantity}${ingredient.unit} needed, You have: ${ingredient.onHand}${ingredient.unit}`);
// });
 
// // 5. Bookstore Search

 
// let books = [
//   { title: "Novel A", author: "X. Y.", genre: "Fiction", year: 2010 },
//   { title: "Tech B", author: "A. B.", genre: "Non-Fiction", year: 1998 },
//   { title: "Poetry C", author: "J. K.", genre: "Poetry", year: 2005 },
//   { title: "Old Manual", author: "S. T.", genre: "Reference", year: 1985 },
//   { title: "Classic D", author: "L. P.", genre: "History", year: 1975 }
// ];
 
// let i = 0;
// let oldBooks = [];
 
// while (i < books.length && oldBooks.length < 3) {
//   if (books[i].year < 2000) {
//     oldBooks.push(books[i]);
//   }
//   i++;
// }
 
// console.log("Books published before 2000:");
// for (let j = 0; j < oldBooks.length; j++) {
//   console.log("- " + oldBooks[j].title + " by " + oldBooks[j].author + " (" + oldBooks[j].year + ")");
// }
 
// console.log(""); // blank line
// console.log("All Books:");
// books.forEach(book => {
//   console.log("- " + book.title + " - " + book.author);
// });
 
// 6. Expense Tracker

 
// let expenses = [
//   { date: "2024-03-01", amount: 45.50, category: "Groceries" },
//   { date: "2024-03-01", amount: 150.00, category: "Rent" },
//   { date: "2024-03-02", amount: 12.75, category: "Coffee" },
//   { date: "2024-03-03", amount: 95.00, category: "Dinner" }
// ]
 
 
// let totalSaved = 0;
// expenses.forEach(expense => {
//   total += expense.amount;
// });
 
// console.log("Total Spending: $" + total.toFixed(2));
 
 
 
// for (let i = 0; i < expenses.length; i++) {
//   let expense = expenses[i];
 
 
//   if (expense.amount > 100.00) {
//     console.log(`${expense.category} - $${expense.amount} Over Budget`);
//   } else {
//     console.log(`${expense.category} - $${expense.amount} Within Budget`);
//   }
// }
 
// // 7. Voting Eligibility Check

// let voters = [
//   { id: 1, name: "Leo", age: 19, registered: false },
//   { id: 2, name: "Mia", age: 17, registered: true },
//   { id: 3, name: "Noah", age: 30, registered: true },
//   { id: 4, name: "Olive", age: 18, registered: false }
// ]
 
// voters.forEach(voter => {
//   if (voter.age >= 18 && voter.registered === true) {
//     console.log(`${voter.name} Eligible to vote`);
   
//   }
//   else{
//     console.log(`${voter.name} not eligible`);
   
//   }
// });
// console.log("\n resgisterred  voters (first unregistered)");
 
// let i = 0
// while (i < voters.length) {
//   if (voters[i].registered === false) {
//     break;
//   }
//   console.log(voters[i].name);
//   i++;
// }
 
 
// // 8. Simple Quiz Scorer


// let correctAnswers = {
//   q1: "Mercury",
//   q2: "Blue",
//   q3: "Triangle"
// };
 
// let userAnswers = [
//   { qNum: "q1", uAnswer: "Mercury" },
//   { qNum: "q2", uAnswer: "Red" },
//   { qNum: "q3", uAnswer: "Triangle" }
// ];
 
// let score = 0;
 
// for (let i = 0; i < userAnswers.length; i++) {
//   let question = userAnswers[i];
//   if (question.uAnswer === correctAnswers[question.qNum]) {
//     score++;
//   }
// }
 
// console.log("Total Score: " + score + " out of " + userAnswers.length);
 
// userAnswers.forEach(answer => {
//   if (answer.uAnswer === correctAnswers[answer.qNum]) {
//     console.log(`${answer.qNum}: Correct`);
//   } else {
//     console.log(`${answer.qNum}: Wrong`);
//   }
// });
 
 
// // 9. Music Playlist Manager


// let songs = [
//   { title: "Song 1", artist: "A", durationSeconds: 180 },
//   { title: "Song 2", artist: "B", durationSeconds: 250 },
//   { title: "Song 3", artist: "C", durationSeconds: 15 },
//   { title: "Song 4", artist: "D", durationSeconds: 320 }
// ]
 
// let allSong = 0;
// let k = 0;
 
// while (i < songs.length && total <= 600) {
//   allSong += songs[i].durationSeconds;
//   i++;
// }
// console.log("Total Playlist Duration (limited to 600s): " + total + " seconds\n");
 
// songs.forEach(song => {
//   if (song.durationSeconds < 60) {
//     console.log(`${song.title}: Too short for radio`);
//   } else {
//     console.log(`${song.title}: Good length`);
//   }
// });
// let longSongs = [];
// songs.forEach(song => {
//   if (song.durationSeconds > 150) {
//     longSongs.push(song.title);
//   }
// });
 
// console.log("\nSongs longer than 150 seconds:");
// console.log(longSongs);
 
 
 
// // 10. Data Aggregator

// let data = [
//   { value: 42 },
//   { value: 15 },
//   { value: 87 },
//   { value: 22 }
// ];
 
// //  total sum & count
// let totalSum = 0;
// let count = 0;
 
// data.forEach(item => {
//   totalSum += item.value;
//   count++;
// });
 
// let averagess = totalSum / count;
 
 
// let min = data[0].value;
// let max = data[0].value;
 
// for (let i = 1; i < data.length; i++) {
//   if (data[i].value < min) {
//     min = data[i].value;
//   } else if (data[i].value > max) {
//     max = data[i].value;
//   }
// }
 
 
// let summary = {
//   totalSum: totalSum,
//   average: averagess,
//   min: min,
//   max: max
// };
 
// console.log(summary);
 



 
//  // 11. Ticket Validator

// let tickets = [
//   { id: "T001", destination: "Tokyo", valid: true },
//   { id: "T002", destination: "Paris", valid: false },
//   { id: "T003", destination: "London", valid: true },
//   { id: "T004", destination: "Rome", valid: true },
//   { id: "T005", destination: "Berlin", valid: false }
// ];
 
// let validCount = 0;
 
// for (let i = 0; i < tickets.length; i++) {
//   if (tickets[i].valid) {
//     validCount++;
//     if (tickets[i].destination === "paris") {
//       console.log("paris found:" + tickets[i].id);
     
//     }
//   }
 
// }
 
// console.log("total vaild tickets:", validCount);
 
// let validTickets = [];
 
// tickets.forEach(ticket => {
//   if (ticket.valid) {
//     validTickets.push(ticket);
//   }
// });
 
// console.log('\nvalid tickets list');
// console.log(validTickets);
 
 
// // 12. Weather Report Processor

 
// let weatherData = [
//   { day: "Mon", highTemp: 28, isSunny: true },
//   { day: "Tue", highTemp: 22, isSunny: false },
//   { day: "Wed", highTemp: 31, isSunny: true },
//   { day: "Thu", highTemp: 25, isSunny: false }
// ];
 
 
// console.log("Daily Weather Report:");
// weatherData.forEach(dayInfo => {
//   console.log(`${dayInfo.day}: Temp = ${dayInfo.highTemp}°C, Sunny = ${dayInfo.isSunny}`);
 
// if (dayInfo.highTemp > 30 && dayInfo.isSunny) {
//     console.log(`${dayInfo.day} is a Heatwave Day!\n`);
//   } else {
//     console.log("");
//   }
// });
 
 
// let p = 0;
// while (p < weatherData.length) {
//   if (!weatherData[p].isSunny) {
//     console.log(` First cloudy day is: ${weatherData[p].day}`);
//     break;
//   }
//   p++;
// }
 
// // 13. Task Completion Checker

 
// let tasks = [
//   { title: "Buy Milk", priority: "Low", completed: true },
//   { title: "Finish Report", priority: "High", completed: false },
//   { title: "Call Client", priority: "Medium", completed: false },
//   { title: "Book Flight", priority: "High", completed: true }
// ];
 
// let highCount = 0;
// for (let i = 0; i < tasks.length; i++) {
//   if (tasks[i].priority === "High") {
//     highCount++;
//   }
// }
// console.log("Total High Priority Tasks:", highCount);
 
// for (let k = 0; k < tasks.length; k++) {
//   if (tasks[k].priority === "High" && tasks[k].completed === false) {
//     console.log("High Priority k:", tasks[k].title);
//   }
// }
 
// const incompleteTasks = [];
// tasks.forEach((task) => {
//   if (!task.completed) {
//     incompleteTasks.push(task);
//   }
// });
 
// console.log("Incomplete:", incompleteTasks);
 
// // 14. User Permissions

// let permissionsConfig = {
//   admin: ["read", "write", "delete", "manage"],
//   editor: ["read", "write"],
//   viewer: ["read"]
// };
 
// let users1 = [
//   { name: "Sam", role: "editor" },
//   { name: "Tina", role: "admin" },
//   { name: "Max", role: "viewer" }
// ];
 
// users1.forEach((user) => {
//   const role = user.role;
//   const userPermissions = permissionsConfig[role]
 
//    console.log(` User: ${user.name} (${role})`);
//   console.log("Permissions:");
 
//   for (let z = 0; z < userPermissions.length; z++) {
//     console.log(" - " + userPermissions[z]);
//   }
 
 
//   if (userPermissions.includes("delete")) {
//     console.log("This user CAN delete content.");
//   } else {
//     console.log("This user CANNOT delete content.");
//   }
 
//   console.log("---------------------");
// });
 
// // 15. Product Price Updater

 
//  let products1 = [
//   { id: 201, name: "Webcam", price: 50.00, category: "electronics" },
//   { id: 202, name: "Coffee Maker", price: 75.00, category: "home" },
//   { id: 203, name: "USB Drive", price: 15.00, category: "electronics" },
//   { id: 204, name: "Blender", price: 40.00, category: "home" }
// ];
 
 
// while (products1.find(p => p.category === "electronics").price <= 60) {
 
 
//   products1.forEach(product => {
//     if (product.category === "electronics") {
//       product.price = product.price * 1.10;
//     } else {
     
//       product.price = product.price;
//     }
//   });
// }
 
 
// products.forEach(product => {
//   console.log(`${product.name} (${product.category}) - $${product.price.toFixed(2)}`);
// });
 
 