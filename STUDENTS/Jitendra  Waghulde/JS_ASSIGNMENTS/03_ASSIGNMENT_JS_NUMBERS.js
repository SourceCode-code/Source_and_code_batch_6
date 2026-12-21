//03_ASSIGNMENT -> TOPIC : JS DATA TYPE - NUMBERS (Math.floor / ceil / round / toFixed / random)
// BASED ON : LECTURE/03_JS_DataType_Numbers.js  +  THEORY_NOTES/03_JS_DataType_Numbers.md

// HOW TO RUN : open terminal -> node 03_ASSIGNMENT_JS_NUMBERS.js
// RULES -> for every "predict the output" question, FIRST write your answer as a comment,
//          THEN write the code, run it and verify. Write your final answer + reason in comments.
// ============================================

// ------------------- SECTION A : BASICS -------------------

//Q1 --> Declare one integer variable and one floating (decimal) variable of your choice.
//       Print both values AND their datatypes using typeof.
//       HINT -> in JS there is NO separate int/float. what does typeof give for BOTH ?
let a = 10, b= 23.99;

console.log(a);  //o/p- 10
console.log(b);   //o/p- 23.99
console.log(typeof (a));  //o/p- number
console.log(typeof (b));   //o/p- number

console.log("-----------------------------------------------------------------------------------");

//Q2 --> A shopkeeper wants to display a price in exact 2 decimal places.
//       let price = 499.5git
//       Print the price in 2 decimal format, and ALSO print the datatype of that formatted value.
//       HINT -> which method formats decimals ? and what datatype does it RETURN ?
//       (getting the datatype wrong here is the most common mistake students make)

let price = 499.5;
console.log(typeof(price.toFixed(2)));

console.log("-----------------------------------------------------------------------------------");

//Q3 --> Predict the output of the below code (write answer as comment, then run and verify)
       console.log(Math.floor(10.2), Math.ceil(10.2), Math.round(10.2))  //o/p- 10, 11, 10
       console.log(Math.floor(10.5), Math.ceil(10.5), Math.round(10.5))  //o/p- 10, 11, 11
      console.log(Math.floor(10.9), Math.ceil(10.9), Math.round(10.9))  //o/p- 10, 11, 11
//       HINT -> floor = down, ceil = up, round = nearest (.5 and above goes UP)

console.log("-----------------------------------------------------------------------------------");

//Q4 --> INTERVIEW QUESTION -> Math.round() and .toFixed() BOTH look like they "round".
//       Write the difference between them in comments (minimum 3 points).
//       Think about : prefix (Math. or not), return type, what each one is used for.

/* 1.Math.round always written with prefix Math.
2. Math.round always returns a return type number.
3. Math.round converts decimal into integer
1.Unlinke Math.round(), for .toFixed() do not need a prefix Math.
2. .toFixed() always return a data type as String.
3. .toFixed() used to round the decimal into fixed decimal position.*/

// ------------------- SECTION B : PREDICT THE OUTPUT -------------------

//Q5 --> Predict the output of the below code (write answer as comment, then run and verify)

console.log(Math.floor(-4.2));  //-5
       console.log(Math.ceil(-4.8))   //-4
       console.log(Math.round(-4.5))  //-4
//       HINT -> floor and ceil do NOT care about "closeness". floor always goes to the LOWER
//       integer, ceil always goes to the HIGHER integer. Think on a number line, not by size.
console.log("-----------------------------------------------------------------------------------");

//Q6 --> Predict the output of the below code (write answer as comment, then run and verify)
       let prices = 99.99
       console.log(Math.floor(prices), Math.ceil(prices), Math.round(prices), prices.toFixed(1))  //99, 100, 100, (100.0 this is not a number, its a string as .toFixed freturns a string) 
//       HINT -> one of these four outputs is NOT a number. which one ? how can you tell from the console ?
console.log("-----------------------------------------------------------------------------------");
//Q7 --> Predict the output of the below code (write answer as comment, then run and verify)
     let x = 10.658912355
       console.log(x.toFixed(2))  //10.66
       console.log(x)             //10.658912355 .tofixed give back a new value and does not change original value
//       HINT -> does toFixed() CHANGE the original variable or only give back a new value ?
console.log("-----------------------------------------------------------------------------------");
//Q8 --> A student writes this line to generate a random number between 1 and 10 :
    console.log(Math.floor(Math.random() * 10) + 1)
//       Answer in comments :
//       a) what is the SMALLEST value it can ever print ?---------------------------------------//1
//       b) what is the LARGEST value it can ever print ?----------------------------------------//10
//       c) can Math.random() itself ever return exactly 1 ? why not ?---------------------------//Math.random() always give values from 0 to 0.9999999... so it can't return exactly 1
//       HINT -> Math.random() gives 0 to 0.999..., multiply by 10 -> 0 to 9.999...
console.log("-----------------------------------------------------------------------------------");
//Q9 --> Predict the output of the below code (write answer as comment, then run and verify)
       console.log(10.658912355.toFixed(2) + 10.658912355.toFixed(2))  //10.6610.66
//       HINT -> what does the + symbol do when BOTH sides are strings ?
//       (this one catches even experienced developers)
console.log("-----------------------------------------------------------------------------------");

// ------------------- SECTION C : LOGIC BUILDING -------------------

//Q10 --> Write a program that simulates rolling TWO dice.
//        Print the value of each dice and the combined total.
//        If the total is 12, also print "DOUBLE SIX!".
//        HINT -> each dice = Math.floor(Math.random() * 6) + 1
let dice1 = Math.floor(Math.random()*6)+1;
let dice2 = Math.floor(Math.random()*6)+1;
console.log("Dice1:"+dice1,"", "Dice2:"+dice2);
console.log("Total=", dice1+dice2);
let total = dice1+dice2;
if(total===12){
    console.log("DOUBLE SIX!");
}

console.log("-----------------------------------------------------------------------------------");
//Q11 --> Write a function randomBetween(min, max) that returns a random INTEGER
//        between min and max (both included). Test it 3 times with (10, 20).
//        HINT -> lecture golden formula -> Math.floor(Math.random() * (max - min + 1)) + min
//        Challenge -> explain in comments WHY we use (max - min + 1) and not (max - min) ?
//        (what would go wrong at the highest end if we removed the +1 ?)
function randomBetween(min, max){
 return Math.floor(Math.random()*(max-min+1))+min;
}
console.log(randomBetween(10, 20));
console.log(randomBetween(10, 20));
console.log(randomBetween(10, 20));
/*
Why (max - min + 1)?

For 10 to 20, which have min and max values are included then we need:
10,11,12,13,14,15,16,17,18,19,20

There are 11 possible values.

20 - 10 + 1 = 11

If we remove +1:
Math.floor(Math.random() * (max - min)) + min

The range becomes:
10 to 19

whrere only the min value is included but the max value (20) would never be generated.
*/
console.log("-----------------------------------------------------------------------------------");
//Q12 --> Write a function randomFloat(min, max) that returns a random FLOAT between min and max,
//        rounded to 1 decimal place.
//        Example -> randomFloat(5.5, 9.3) can give 6.7, 8.2, etc.
//        HINT -> here you do NOT need Math.floor... think WHY floats must stay as they are,
//        and which method is used at the END to fix the decimal places.

function randomFloat(min, max){
       return (Math.random()*(max-min+1)+min).toFixed(1);
}
console.log(randomFloat(5.5, 9.3));

console.log("-----------------------------------------------------------------------------------");
//Q13 --> Write a function roundTo5(num) that rounds ANY number to the NEAREST multiple of 5.
//        Example -> roundTo5(28) -> 30 | roundTo5(32) -> 30 | roundTo5(37) -> 35
//        HINT -> Math.round() rounds to the nearest INTEGER. how do you make 5 behave like 1 ?
//        (divide by 5 first, round, then ...?)

function roundTo5(N){
       return Math.round(N/5)*5;
}
console.log(roundTo5(28));
console.log(roundTo5(32));
console.log(roundTo5(37));
console.log("-----------------------------------------------------------------------------------");
//Q14 --> Write a program to generate a random 4-digit OTP.
//        Rules -> OTP must be between 1000 and 9999 (never 3 digits).
//        Print it as "Your OTP is : XXXX"
//        HINT -> use the golden formula from Q11 with min = 1000, max = 9999

function randomOtp(min, max){
       return Math.floor(Math.random()*(max-min-1)+min+1);
}

console.log("Your OTP is :", randomOtp(1000,9999));
console.log("-----------------------------------------------------------------------------------");
//Q15 --> Write a program to generate a random INDIAN mobile number.
//        Rules -> total 10 digits, first digit must be 6, 7, 8 or 9.
//        Print it as a single readable string like "9876543210"
//        HINT -> split in 2 parts like the lecture : firstDigit (6-9) + remaining 9 digits.
//        Challenge -> how do you JOIN two numbers so they print as ONE string, not "6 987654321" ?

let firstDigit= Math.floor(Math.random()*(9-6+1)+6);
let remDigits = Math.round(Math.random()*1000000000);
console.log("Random mobile no is: +91 "+`${firstDigit}${remDigits}`);
console.log("-----------------------------------------------------------------------------------");
//Q16 --> Given the number below, write code to round it to 2 decimal places
//        and store the RESULT as an actual NUMBER (not a string).
//        let amount = 1234.56789    // expected output -> 1234.57
//        HINT -> one way : multiply by 100, round it, then divide by 100.
//        Then compare your result with amount.toFixed(2) using typeof - what is the difference ?
let amount = 1234.56789;
console.log("Expected amount is:",(Math.round(amount*100))/100);
console.log("-----------------------------------------------------------------------------------");
// ------------------- SECTION D : INTERVIEW QUESTIONS (answer in comments) -------------------

//Q17 --> INTERVIEW QUESTION -> predict and explain (do NOT guess, reason on a number line) :
//        Math.floor(-4.2) , Math.ceil(-4.8) , Math.round(-4.5)----------O/p- -5, -4, -4
//        Then answer : why is Math.floor(-4.2) NOT -4 ?--------Because math.floor always goes to lower side
//        HINT -> "-4.2 rounded down" means moving AWAY from zero, not towards it.

//Q18 --> INTERVIEW QUESTION -> what is the output range of Math.random() ?
//        Write in comments : minimum value, maximum value, and whether it can ever reach the maximum.
//Answer- min value is 0. and max value is 1 which is exclusive. But it never reach to 1, it can be close to 1 like 0.999999...
//        Also mention any 3 real-world uses of Math.random() (from the lecture).
/*Answer- 1.it is used to generate random testdata
2.It is used to generate non predictible like OTP or tokens
3.It is used for encryption of credentials*/

//Q19 --> INTERVIEW QUESTION (CLASSIC) -> predict the output of the below code and explain why :
     // console.log(0.1 + 0.2); //----------------o/p- 0.3000000000004 because js stored it as binary
       // console.log(0.1 + 0.2 === 0.3); //-----------o/p- it is false because in javascript, the floating point numbers stored as binary approximations, it creates tiny precision errors 
//        HINT -> JS follows IEEE-754 (binary floating point). some decimal numbers CANNOT be
//        stored exactly in binary. How would you FIX the comparison ? (one line, use a method
//        you learned in this lecture)
console.log(Number((0.1+0.2).toFixed(1))===0.3);
console.log("-----------------------------------------------------------------------------------");
// ------------------- SECTION E : BONUS CHALLENGE -------------------

//Q20 --> BONUS -> generate a random Aadhaar number in the EXACT format "XXXX XXXX XXXX".
//        Rules -> 12 digits total, grouped in 3 blocks of 4 digits with a space between blocks.
//        Print it as one single string. Example -> "4821 9057 3364"
//        HINT -> each block must be a 4-DIGIT number (1000 to 9999) so it never shows 3 digits,
//        then JOIN the 3 blocks with spaces.
let block1= Math.round(Math.random()*(9999-1000+1)+1000);
let block2= Math.round(Math.random()*(9999-1000+1)+1000);
let block3= Math.round(Math.random()*(9999-1000+1)+1000);
console.log("Random Aadhar number is:",block1,block2, block3);
console.log("-----------------------------------------------------------------------------------");
//Q21 --> BONUS (MINI PROJECT - BILLING RECEIPT) ->
//        A customer buys 3 items with these prices : 199.99, 449.50, 89.75
//        a) calculate the total bill
//        b) apply a random discount between 5% and 15% on the total (use randomBetween logic)
//        c) calculate the final amount after discount
//        d) print the receipt in EXACTLY this format (use toFixed) :
//           Total      : Rs. 739.24
//           Discount   : 10.0%
//           Final Bill : Rs. 665.32
//        HINT -> discount = total * (randomPercent / 100). Round at the END, not in between.
let Total = (Number(199.99+449.50+89.75));
let discountPercent = Math.floor(Math.random()*(15-5+1)+5);
let discountAmount = Total*(discountPercent/100);
let finalBill= Total-discountAmount;
console.log("Total      :",Total.toFixed(2));
console.log("Discount   :",discountPercent.toFixed(2)+"%");
console.log("Final bill :",finalBill.toFixed(2));

console.log("-----------------------------------------------------------------------------------");
// ============================================
// SUBMISSION CHECKLIST
// 1. every "predict" question has your guess written BEFORE you ran the code
// 2. every Q has its verified answer in comments
// 3. file runs without any error -> node 03_ASSIGNMENT_JS_NUMBERS.js
// ============================================
