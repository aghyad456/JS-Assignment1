/* -------------------------- Question 1 --------------------------*/

/*  
Question 1:
   Write a program that allow to user enter number then print it
   Example:
   Input: 5
   Output: 5 
   */
/* var userInput = window.prompt("Enter a number:");
var number = Number(userInput);
if (userInput.trim() === "") {
    alert("You must enter something!");
} else if (isNaN(number)) {
    alert("Please enter a valid number, not text.");
} else {
    console.log("Output:", number);
    alert("Output: " + number);
} */

/* -------------------------- //Question 1 //--------------------------*/
/* -------------------------- Question 2--------------------------*/
/*  Question 2:
Write a program that take number from user then 
print yes if that number can divide by 3 and 4 
otherwise print no
*/


/* var userInput = prompt("Enter a number:");
var number = Number(userInput);


if (userInput.trim() === "") {
    window.alert("You must enter something!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else {
    if (number % 3 === 0 && number % 4 === 0) {
        console.log("Yes");
        window.alert("Yes");
    } else {
        console.log("No");
        window.alert("No");
    }
}
 */
/* -------------------------- //Question 2 //--------------------------*/

/*  Question 3:
   Write a program that allows the user to insert 2 integers 
   then print the max
    */


/* var firstInput = prompt("Enter the first integer:");
var num1 = Number(firstInput);


var secondInput = prompt("Enter the second integer:");
var num2 = Number(secondInput);


if (firstInput.trim() === "" || secondInput.trim() === "") {
    window.alert("You must enter two numbers!");
} else if (isNaN(num1) || isNaN(num2)) {
    window.alert("Both inputs must be valid numbers!");
} else {
 
    if (num1 > num2) {
        console.log("Max is:", num1);
        window.alert("Max is: " + num1);
    } else if (num2 > num1) {
        console.log("Max is:", num2);
        window.alert("Max is: " + num2);
    } else {
        console.log("Both numbers are equal:", num1);
        window.alert("Both numbers are equal: " + num1);
    }
}
 */
/* -------------------------- //Question 3 //--------------------------*/
/* 
Question 4:
   Write a program that allows the user to insert an integer 
   then print negative if it is negative number 
   otherwise print positive
  */

/* var userInput = prompt("Enter an integer:");
var number = Number(userInput);


if (userInput.trim() === "") {
    window.alert("You must enter something!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else {

    if (number < 0) {
        console.log("negative");
        window.alert("negative");
    } else {
        console.log("positive");
        window.alert("positive");
    }
}
 */
/* -------------------------- //Question 4 //--------------------------*/
/* 
   Question 5:
   Write a program that take 3 integers from user 
   then print the max element and the min element
   */
/* 
var input1 = prompt("Enter the first integer:");
var input2 = prompt("Enter the second integer:");
var input3 = prompt("Enter the third integer:");

var num1 = Number(input1);
var num2 = Number(input2);
var num3 = Number(input3);


if (input1.trim() === "" || input2.trim() === "" || input3.trim() === "") {
    window.alert("You must enter all three numbers!");
} else if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    window.alert("All inputs must be valid numbers!");
} else {
   
    var max = num1;
    if (num2 > max) max = num2;
    if (num3 > max) max = num3;

    
    var min = num1;
    if (num2 < min) min = num2;
    if (num3 < min) min = num3;

    console.log("Max element =", max);
    console.log("Min element =", min);
    window.alert("Max element = " + max + "\nMin element = " + min);
} */
/* -------------------------- //Question 5 //--------------------------*/
/* 
   Question 6:
   Write a program that allows the user to insert integer number 
   then check if a number is even or odd
    */
/* 
var userInput = prompt("Enter an integer:");
var number = Number(userInput);


if (userInput.trim() === "") {
    window.alert("You must enter a number!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else {
  
    if (number % 2 === 0) {
        console.log("even");
        window.alert("even");
    } else {
        console.log("odd");
        window.alert("odd");
    }
} */
/* -------------------------- //Question 6 //--------------------------*/
/*
   Question 8:
   Write a program that take character from user 
   then if it is vowel chars (a,e,i,o,u) 
   then print vowel otherwise print consonant
   */

/* var userInput = prompt("Enter a single character:");
userInput = userInput.trim(); 

if (userInput === "") {
    window.alert("You must enter something!");
} else if (userInput.length !== 1) {
    window.alert("Please enter only one character!");
} else if (!isNaN(Number(userInput))) {
    window.alert("Please enter a letter, not a number!");
} else {

    var charLower = userInput.toLowerCase();
   
    if (charLower === 'a' || charLower === 'e' || charLower === 'i' || charLower === 'o' || charLower === 'u') {
        console.log("vowel");
        window.alert("vowel");
    } else {
        console.log("consonant");
        window.alert("consonant");
    }
}
 */
/* -------------------------- //Question 8 //--------------------------*/
/*
   Question 9:
   Write a program that allows user to insert integer 
   then print all numbers between 1 to that number
  */

/* var userInput = prompt("Enter an integer:");
var number = Number(userInput);

if (userInput.trim() === "") {
    window.alert("You must enter a number!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else if (number < 1) {
    window.alert("Please enter a number greater than or equal to 1.");
} else {
    var output = "";
    for (var i = 1; i <= number; i++) {
        output += i;
        if (i !== number) output += ", "; 
    }
    console.log(output);
    window.alert(output);
} */

/* -------------------------- //Question 9 //--------------------------*/
/* 
   Question 10:
   Write a program that allows user to insert integer 
   then print a multiplication table up to 12
   */

/* var userInput = prompt("Enter an integer:");
var number = Number(userInput);


if (userInput.trim() === "") {
    window.alert("You must enter a number!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else {
    var output = "";
    for (var i = 1; i <= 12; i++) {
        output += number * i;
        if (i !== 12) output += " "; 
    }
    console.log(output);
    window.alert(output);
} */
/* -------------------------- //Question 10 //--------------------------*/
/* 
   Question 11:
   Write a program that allows user to insert number 
   then print all even numbers between 1 to this number
   */

/* var userInput = prompt("Enter a number:");
var number = Number(userInput);


if (userInput.trim() === "") {
    window.alert("You must enter a number!");
} else if (isNaN(number)) {
    window.alert("Please enter a valid number, not text.");
} else if (number < 2) {
    window.alert("No even numbers in this range!");
} else {
    var output = "";
    for (var i = 2; i <= number; i += 2) {
        output += i + " ";
    }
    console.log(output.trim());
    window.alert(output.trim());
} */
/* -------------------------- //Question 11 //--------------------------*/
/* 
   Question 12:
   Write a program that take two integers then print the power
 */

/* var baseInput = prompt("Enter the base number:");
var exponentInput = prompt("Enter the exponent:");

var base = Number(baseInput);
var exponent = Number(exponentInput);


if (baseInput.trim() === "" || exponentInput.trim() === "") {
    window.alert("You must enter two numbers!");
} else if (isNaN(base) || isNaN(exponent)) {
    window.alert("Please enter valid numbers, not text.");
} else if (exponent < 0) {
    window.alert("This program does not handle negative exponents.");
} else {
    var result = 1;
    for (var i = 1; i <= exponent; i++) {
        result *= base;
    }
    console.log(base + "^" + exponent + " = " + result);
    window.alert(base + "^" + exponent + " = " + result);
}
 */
/* -------------------------- //Question 12 //--------------------------*/
/*
   Question 13:
   Program to enter marks of 5 subjects
   then calculate Total, Average, Percentage
   */
/* 
var s1 = Number(prompt("Enter marks of subject 1:"));
var s2 = Number(prompt("Enter marks of subject 2:"));
var s3 = Number(prompt("Enter marks of subject 3:"));
var s4 = Number(prompt("Enter marks of subject 4:"));
var s5 = Number(prompt("Enter marks of subject 5:"));


if (isNaN(s1) || isNaN(s2) || isNaN(s3) || isNaN(s4) || isNaN(s5)) {
    window.alert("Please enter valid numbers only.");
} else {
    var total = s1 + s2 + s3 + s4 + s5;
    var average = total / 5;
    var percentage = (total / 500) * 100;

    console.log("Total Marks = " + total);
    console.log("Average Marks = " + average);
    console.log("Percentage = " + percentage + "%");

    window.alert(
        "Total Marks = " + total +
        "\nAverage Marks = " + average +
        "\nPercentage = " + percentage + "%"
    );
}
 */
/* -------------------------- //Question 13 //--------------------------*/
/* 
   Question 14:
   Program to input month number
   and print number of days in that month
    */

/* var month = Number(prompt("Enter month number (1-12):"));

if (isNaN(month) || month < 1 || month > 12) {
    window.alert("Please enter a valid month number between 1 and 12.");
} else {
    var days;

    if (month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
        days = 31;
    } else if (month === 4 || month === 6 || month === 9 || month === 11) {
        days = 30;
    } else if (month === 2) {
        days = "28 or 29"; 
    }

    console.log("Days in Month: " + days);
    window.alert("Days in Month: " + days);
} */

/* -------------------------- //Question 14 //--------------------------*/
/* 
   Question 15:
   Program to input marks of five subjects,
   calculate percentage and grade
  */

/* var physics = Number(prompt("Enter marks of Physics:"));
var chemistry = Number(prompt("Enter marks of Chemistry:"));
var biology = Number(prompt("Enter marks of Biology:"));
var math = Number(prompt("Enter marks of Mathematics:"));
var computer = Number(prompt("Enter marks of Computer:"));

// Total marks
var total = physics + chemistry + biology + math + computer;

// Calculate percentage
var percentage = (total / 500) * 100;

// Determine grade
var grade;

if (percentage >= 90) {
    grade = "A";
} else if (percentage >= 80) {
    grade = "B";
} else if (percentage >= 70) {
    grade = "C";
} else if (percentage >= 60) {
    grade = "D";
} else if (percentage >= 40) {
    grade = "E";
} else {
    grade = "F";
}

// Output
console.log("Total Marks = " + total);
console.log("Percentage = " + percentage + "%");
console.log("Grade = " + grade);

window.alert("Total Marks = " + total +
             "\nPercentage = " + percentage.toFixed(2) + "%" +
             "\nGrade = " + grade); */
/* -------------------------- //Question 15 //--------------------------*/
// ******************************** Using switch case*******************************
/* 
   Question 16 - Using switch
   Total number of days in a month
    */

/* var month = Number(prompt("Enter month number (1-12):"));
var days;

switch (month) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        days = 31;
        break;
    case 4: case 6: case 9: case 11:
        days = 30;
        break;
    case 2:
        days = 28; 
        break;
    default:
        days = "Invalid month number!";
}

console.log("Days in Month: " + days);
window.alert("Days in Month: " + days);
 */


/* -------------------------- //Question 16 //--------------------------*/
/* 
  /*
   Question 17 - Using switch
   Check vowel or consonant
    */

/* var char = prompt("Enter a single alphabet:").toLowerCase();
switch(char) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
        console.log("Vowel");
        window.alert("Vowel");
        break;
    default:
        console.log("Consonant");
        window.alert("Consonant");
}
 */
/* -------------------------- //Question 17 //--------------------------*/
/* 
   Question 18 - Using switch
   Maximum between two numbers
  */

/* var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

switch(true) {
    case (num1 > num2):
        console.log("Maximum = " + num1);
        window.alert("Maximum = " + num1);
        break;
    case (num2 > num1):
        console.log("Maximum = " + num2);
        window.alert("Maximum = " + num2);
        break;
    default:
        console.log("Both numbers are equal");
        window.alert("Both numbers are equal");
} */
/* -------------------------- //Question 18 //--------------------------*/
/* 
   Question 19 - Using switch
   Check positive, negative or zero
  */

/* var num = Number(prompt("Enter a number:"));

switch(true) {
    case (num > 0):
        console.log("Positive");
        window.alert("Positive");
        break;
    case (num < 0):
        console.log("Negative");
        window.alert("Negative");
        break;
    default:
        console.log("Zero");
        window.alert("Zero");
}
 */
/* -------------------------- //Question 19 //--------------------------*/
/* 
   Question 20 - Using switch
   Simple Calculator
    */

var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;

switch(operator) {
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break;
    case "*":
        result = num1 * num2;
        break;
    case "/":
        if(num2 === 0) {
            window.alert("Cannot divide by zero!");
        } else {
            result = num1 / num2;
        }
        break;
    default:
        window.alert("Invalid operator! Use +, -, *, / only.");
}

if(result !== undefined) {
    console.log("Result: " + result);
    window.alert("Result: " + result);
}
/* -------------------------- //Question 20 //--------------------------*/

