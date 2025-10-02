


//---------loop start -----//


let scores = [34, 56, 83, 21, 67];
let total = 0;

for (let score = 0; score < scores.length; score++) {
  total += scores[score];
}

let avarage = total / scores.length;

console.log("total :", total, "Avarage :", avarage);

let cartPrices = [13.55, 20, 5.21, 6, 7.8];
let pricesTotal = 0;
let subtotal = 0;
let tax = 8;

for (let price = 0; price < cartPrices.length; price++) {
  pricesTotal += cartPrices[price];
}

let totals = pricesTotal.toFixed(2);

tax *= totals / 100;
subtotal = totals - tax;
console.log(totals, tax.toFixed(2), subtotal.toFixed(2));

// let numbers = [2, 7];

// for (let num1 = 1; num1 <= 2; num1++) {
//   for (let num2 = 0; num2 < numbers.length; num2++) {
//     let sum = num1 + numbers[num2];

//     console.log(sum);
//   }
// }


let num2 = 7;

for (let num1 = 1; num1 <= 10; num1++) {
  let sum = num1 * num2;
  console.log(num1, "*", num2, "=", sum);
}

// let date = new Date();
// console.log(date.getSeconds());
// console.log(date.getDay());

// console.log(Math.PI);


// let min = 10;
// let max = 30;
// function myRandomNumber (min ,max){
//    return Math.floor(Math.random()*(max-min+1));
// }
// console.log(myRandomNumber(min ,max));



let uppercase = 0;
let lowercase = 0;
let numbercount = 0;
let spcialcount = 0;
let password = "Ae@#&&276";

for  (let pass = 0; pass<password.length ;pass++){
       let char = password[pass];
       if(char>="A" && char <= "Z"){
        uppercase++
       }
       else if (char>="a" && char <= "z" ){
        lowercase++
       }
       else if(char>="0" && char <= "9"){
        numbercount++
       }
      else{
        spcialcount++
      }
}
      let strength = "";
      if(uppercase>0 && lowercase>0 && numbercount>0 && spcialcount >0 && password.length>=12 ){
        strength = "very strong" ;
      }
      else if(uppercase>0 && lowercase>0 && numbercount>0 || spcialcount >0 && uppercase>0 && lowercase>0 || password.length>=10){
        strength = "strong" ;
      }
      else if(password.length >=8){
        strength = "medium" ;
      }
      else{
        strength = "weak" ;
      }

 console.log(strength)

const attendance = ["present","absent","present","late","present" ]
let present = 0;
let absent = 0;
let late = 0;


for (let day = 0 ; day<attendance.length ; day++){
   
  if(attendance[day] === "present"){
    present ++;
  }
  else if(attendance[day] === "absent"){
    absent++;
  }
  else {
    late++
  }
}

let attended = present+late
let totaldays = attendance.length
let attendancePersent = (attended/totaldays )*100

console.log("present", present);
console.log("absent" ,absent);
console.log("late", late);
console.log("attended" ,attended);
console.log(attendancePersent,"%");


const celsius = [0,11,23,1,24];

for (let cel = 0 ; cel <celsius.length; cel++){

    let c = celsius[cel];
    let f = (c*9/5)+32 ;
    console.log(`${c} C = ${f} F `)
}



let quantities = [5, 0, 12, 3, 0, 8];
let outOfStock = 0;
let lowStock = 0;
let inStock = 0;

for(let i = 0 ; i<quantities.length; i++){
  let product = quantities[i];
  if(product<=0){
     outOfStock++ ;
  }
  else if(product >=1 && product <= 5){
    lowStock++;

  }
  else{
    inStock++;
  }
}

console.log(` Out of Stock : ${outOfStock} , Low Stock : ${lowStock} IN Stock : ${inStock}`)



let balance = 50000;

let withdrawal = [500,400,900,300,200,0];

for (let i = 0; i< withdrawal.length ; i++){
    let withdraw = withdrawal[i];
    if(withdraw===0 ){
      console.log(balance)
    }
    else if(withdraw>balance){
      console.log("insufficient balance")
    }
    else{
      balance -=withdraw
      console.log("withdraw :",withdraw ,"Remaining balance :",balance)

    }

}
if(balance===0){
  console.log("Account empty")
}



let guess = 20;
let attempt = 0;

for (let attempt = 1; attempt <= 5; attempt++) {
  let randomNumber = Math.floor(Math.random() * 50) + 1;
   console.log(`Random attempt ${attempt}: ${randomNumber}`);
  if(randomNumber >=20 && randomNumber <=50 ){
    if( guess === randomNumber ){
           console.log("Correct!")
           break;
    }
    console.log("Too High")
  }
   else if(randomNumber >=1 && randomNumber <=19){
    console.log("Too low")
  }
  else  {
   
  
} 
 
}

let streak = 0;
let totalRolls = 0;
 
for( ;;){
  let roll = Math.floor(Math.random() * 6) + 1;
  totalRolls++;
  if (roll === 6){
    streak++;
  }
  else{
    streak++;
  }
 
console.log("Roll:", roll, "Current streak:", streak);
 
    if (streak === 3) {
        console.log("Success!");
        break;
    }
 
  }

let week = 0
let weeklySaving = 25;
let goal = 500;
let totalSaved =0;
;
 
for (; totalSaved < goal; week++) {
  totalSaved += weeklySaving;
  console.log(`Week ${week + 1}: Saved $${weeklySaving}, Total: $${totalSaved}`);
 
 
}
 
console.log(`Goal reached in ${week} weeks!`);