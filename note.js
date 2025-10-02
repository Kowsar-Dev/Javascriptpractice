// const car = {
//     name : "BMW",
//     color:"white",
//     weight:"900kg",
//     start :function (){
//         console.log("car is starting")

//     }
// }
// console.log(car.name),
// console.log(car['color']),
// car.start()

// const person = {
//     firstName : "Kowsar",
//     lastName :"Ahmed",
//     id :668829,
//     fullName : function (){
//         return this.firstName + " " + this.lastName;
//     }
// }
// console.log(person.fullName())

// num1 = 10;
// num2 = 6 ;
// num3 = 15;

// if(num1>num2 && num1>num3){
//     console.log("The bigNumber is :" + num1)
// }

// else if(num2>num1 && num2>num3){
//     console.log("The bigNumber is :"+ num2)
// }

// else{
//     console.log("The bigNumber is :" + num3)
// }

// let number1 =11;
// let number2 = 9;
// let number3 = 13;

// if (number1 >number2 && number1 > number3){

//     console.log(`The Big Number is : ${number1}`)

// }
// else if (number2 >number2 && number2 > number3){

//     console.log(`The Big Number is : ${number2}`)
// }

// else{
//     console.log(`The Big Number is : ${number3}`)
// }

// let num1 = 20;
// let num2 = 10;
// let num3 = 30;

// if(num1<num2 && num1<num3){
//     console.log("The smallest Number is :" +num1)
// }
// else if (num2<num1 && num2<num3){
//     console.log("The Smallest Number is :" +num2)
// }
// else{
//     console.log("The smallest Number is :" +num3)
// }

// let mark =79;

// if(mark > 100 || mark <0 ){
//     console.log("Invalid Mark");
// }
// else if(mark>=80){
//     console.log("A+");
// }
// else if( mark >= 70){
//     console.log("A-");

// }
// else if(mark >= 60){
//   console.log("A")
// }
// else if(mark >= 33){
//     console.log("pass")
// }
// else{
//     console.log("fail")
// }

// let myMark = 80;

// if(mark > 100 || mark <0 ){
//     console.log("Invalid Mark");
// }
//  else if(myMark >= 80){
//     console.log("I got A+")
// }
// else if( myMark >=70){
//     console.log("I got A-")
// }
// else if( myMark >=60){
//      console.log("I got A")
// }
// else{
//     if(myMark>=33){
//         console.log("I am pass")

//     }
//     else if(myMark<=32){
//         console.log("I am fail")
//     }
// }

// for(let a=1; a>=-5 ;a--){
//     console.log(a)
// }
// for (let b = 1 ; b<=8; b++){
//     console.log(b)

// }
// // let students = [ "rahim","karim","sabbir","tanjir"];

// for( let s =0; s < students.length ; s++){
//     console.log(students[s])

// }

// let catagories = ["bad","good","honest","silent"];

// for(let quality = 0 ; quality < catagories.length ; quality++){
//     console.log(catagories[quality])
// }

// let marks = [95, 82, 67, 54, 30, 78];
// // let total = 0;
// // let passedStudents = [];

// for (let i = 0; i < marks.length; i++) {
//     let mark = marks[i];

//     // মার্কস যোগ করা
//     total += mark;

//     // ফিল্টার করা: যারা পাস করেছে (mark >= 33)
//     if (mark >= 33) {
//         passedStudents.push(mark);
//     }
// }

// console.log("\nTotal Marks:", total);
// console.log("Passed Students:", passedStudents);

// let Marks = [64,55,67,90,38,22,44,33,26];
// let total = 0;
// let passedStudents = [];

// for( let i = 0 ; i< Marks.length; i++ ){
//     let marks = Marks[i];

//     total +=marks;
//     if(marks >=33){
//         passedStudents.push(marks);
//     }
// }
// console.log("Total Marks :" ,total)
// console.log( "PassedStudents :",passedStudents)

// const fruits = ["Apple","Mango","orange","banana"];

// fruits[2]="pineapple";

// console.log( fruits[2]);
// fruits.push("lemon");
// fruits.unshift("licchi");
// // fruits.pop();
// // fruits.shift();

// console.log(fruits);

// let mylist = fruits.length;

// console.log(toString, mylist)

// const my_friends_names = ["Soikot","Hasim", "Mahi","Mormo"];

//  my_friends_names.splice(2, 1, "Shaon","Tuhin","Leon");

// // console.log(my_friends_names)

// // const best_friend = my_friends_names.slice (5);
// // console.log(best_friend);

// const friends = [...my_friends_names].sort();
// const friendsReverse =[...friends].reverse();

// // console.log(friends);
// console.log(friendsReverse);

// //----- if else condition start ----\\

// let age = 12;

// if (age >= 0 && age <= 12) {
//   console.log("you are a Child");
// } else if (age >= 13 && age <= 17) {
//   console.log("you are a Teenager");
// } else if (age >= 18 && age <= 59) {
//   console.log("you are a Adult");
// } else if (age >= 60 && age <= 100) {
//   console.log("you are a Senior");
// } else {
//   console.log("Invalid Age");
// }

// let temperature = 23;

// if (temperature < 10) {
//   console.log("Wear heavy winter clothes");
// } else if (temperature >= 10 && temperature <= 19) {
//   console.log("Wear a jacket");
// } else if (temperature >= 20 && temperature <= 30) {
//   console.log("Wear light clothing");
// } else {
//   console.log("Wear shorts and t-shirt");
// }

// const score = 66;

// if (score > 100 || score < 0) {
//   console.log("invalid score");
// } else if (score >= 60 && score >= 100) {
//   console.log("passed");
// } else if (score >= 0 && score < 60) {
//   console.log("failed");
// } else {
//   console.log("score is undifined");
// }

// const speed = 8;

// if (speed <= 50 && speed >= 0) {
//   console.log("Safe driving");
// } else if (speed >= 51 && speed <= 60) {
//   console.log("Minor speeding -warning");
// } else if (speed >= 61 && speed <= 80) {
//   console.log("Speeding -fine required");
// } else {
//   console.log("Dangerous speeding -license suspension");
// }

// const balance = 1000;
// const withdrawAmount = 120;

// if (withdrawAmount > balance) {
//   console.log("Insufficient funds");
// } else if (withdrawAmount < 100) {
//   console.log("Warning : Low balance after withdrawal");
// } else {
//   console.log("Transaction Successful");
// }

// // ----- if else condition end ----\\

// //---- switch statements start ----\\

// const dayNumber = 3;

// switch (true) {
//   case dayNumber == 1:
//     console.log("Today is Monday");
//     break;
//   case dayNumber == 2:
//     console.log("Today is Tuesday");
//     break;
//   case dayNumber == 3:
//     console.log("Today is Wednesday");
//     break;
//   case dayNumber == 4:
//     console.log("Today is Thursday ");
//     break;
//   case dayNumber == 5:
//     console.log("Today is Friday");
//     break;
//   case dayNumber == 6:
//     console.log("Today is Saturday");
//     break;

//   case dayNumber == 7:
//     console.log("Today is Sunday");
//     break;
//   default:
//     console.log("Invalid day");
//     break;
// }

// const Num1 = 30;
// const Num2 = 40;

// let operator = "+";

// switch (operator) {
//   case "/":
//     console.log(Num1 / Num2);
//     break;
//   case "+":
//     console.log(Num1 + Num2);
//     break;
//   case "-":
//     console.log(Num1 - Num2);
//     break;
//   case "*":
//     console.log(Num1 * Num2);
//     break;
//   default:
//     console.log("Invalid Number");
//     break;
// }

// let monthNumber = 4;

// switch (true) {
//   case (monthNumber >= 1 && monthNumber <= 2) || monthNumber == 12:
//     console.log("Winter");
//     break;
//   case monthNumber >= 3 && monthNumber <= 5:
//     console.log("Spring");
//     break;
//   case monthNumber >= 6 && monthNumber <= 8:
//     console.log("Summer");
//     break;
//   case monthNumber >= 9 && monthNumber <= 11:
//     console.log("Fall");
//     break;
//   default:
//     console.log("Invalid Month");
//     break;
// }

// let menuChoiceNumer = 8;

// switch (true) {
//   case menuChoiceNumer <= 1:
//     console.log("Pizza -$15");
//     break;
//   case menuChoiceNumer <= 2:
//     console.log("Burger -$10");
//     break;
//   case menuChoiceNumer <= 3:
//     console.log("Pasta -$12");
//     break;
//   case menuChoiceNumer <= 4:
//     console.log("Salad -$8");
//     break;
//   case menuChoiceNumer <= 5:
//     console.log("Drink -$3");
//     break;

//   default:
//     console.log("Invalid MenuChoice");
//     break;
// }

// let numbericGrade = 70;

// switch (true) {
//   case numbericGrade >= 90 && numbericGrade <= 100:
//     console.log("A");
//     break;
//   case numbericGrade >= 80 && numbericGrade <= 89:
//     console.log("B");
//     break;
//   case numbericGrade >= 70 && numbericGrade <= 79:
//     console.log("C");
//     break;
//   case numbericGrade >= 60 && numbericGrade <= 69:
//     console.log("D");
//     break;
//   case numbericGrade > 60:
//     console.log("F");
//     break;

//   default:
//     console.log("Invalid Grade");
//     break;
// }

// let Age = 2;
// let day = 1;
// let time = 10.0;

// if (Age < 12) {
//   console.log("Children Ticket price is : $5");
//   if (time < 17) {
//     console.log("You got a discount $2");
//   }
// } else if (Age > 65) {
//   console.log("Seniors Ticket price is : $7");
//   if (time < 17) {
//     console.log("You got a discount $2");
//   }
// } else {
//   if (Age >= 18 && Age <= 65) {
//     console.log("Adult Ticket price is : $12");
//   } else if (day >= 1 && day <= 6) {
//     console.log("Weekdays Ticket price is $10");
//   } else if (time < 17) {
//     console.log("You got a discount $2");
//   }
// }

// const shippingType = ["Standard", "Express", "Overnight"];

// let weight = 9;

// let distance = 30;

// let shipping = shippingType[2];
// let productPrice = 10;
// let shipping_charge_standard = 5 + 0.5 * weight;
// let shipping_charge_Express = 10 + 1* weight;
// let shipping_charge_Overnight = 20 + 2 * weight;

// if (productPrice > 100 && distance < 50) {
//   if (shipping == "Standard") {
//     console.log("shippingCharge free");
//   } else if (shipping == "Express") {
//     console.log("shippingCharge free");
//   } else if (shipping == "Overnight") {
//     console.log("shippingCharge free");
//   } else {
//     console.log("Invalid Input");
//   }
// } else if (shipping == "Standard") {
//   console.log(`shippingCharge is $${shipping_charge_standard}`);
// } else if (shipping == "Express") {
//   console.log(`shippingCharge is $${shipping_charge_Express}`);
// } else if (shipping == "Overnight") {
//   console.log(`shippingCharge is $${shipping_charge_Overnight}`);
// } else {
//   console.log("Invalid Input");
// }

// let GPA = 4 ;
// let income = 40000;
// let activity = 20
// let scholarshipAmount = 0;

// if(income<50000 && activity >=20){

//  if(GPA >=3.5 && GPA <=3.7){
//     console.log("You got 50% Scholarship");

// }
// else if (GPA >=3.8 && GPA <= 4){
//      console.log("You got 60% Scholarship");
// }
// else if (GPA >=4.1 && GPA <= 4.5){
//      console.log("You got 70% Scholarship");
// }
// else if (GPA >=4.6 && GPA <= 5){
//      console.log("You got 90% Scholarship");
// }
// else{
//     console.log ("You are not eligible")
// }
// }
// else{
//     console.log ("You are not eligible")
// }

// let username = "kowsar";
// let password = "1234";
// let attempts = 1;

// if (attempts >= 1 && attempts <= 3) {
//   if (username !== "kowsar" && password !== "1234") {
//     console.log("Both are wrong", "\n", "You have 0 attempts left");
//   } else if (username !== "kowsar") {
//     console.log("Invalid username", "\n", "You have 2 attempts left");
//   } else if (password !== "1234") {
//     console.log("Invalid password", "\n", "You have 1 attempts left");
//   } else if (username === "kowsar" && password === "1234") {
//     console.log("successful login");
//   } else {
//     console.log("Something is wrong");
//   }
// } else if (attempts > 3) {
//   console.log("Your account is locked");
// }

// const points = [22,43,56,67,34,65,21,34];
// points.sort(function (a,b){
//   return a-b;
// });

// for(let point = 0 ; point < points.length; point++){
//   console.log(points[point])

// }

// console.log(points);

// const students =["akash","mahi","ridoy","nahid" ,"bijoy"];
// students.sort();
// console.log(students);
// students.sort(console.log(students));

// for (let number = 0; number < points.length; number++){

//   for(let student = 0 ; student < students.length; student++ ){
//   console.log(students[student]);

// }

// }

// const user = { Name: "Kowsar", Roll: "668829" };

// for (key in user) {
//   console.log(user[key]);
// }