// Task 1: Add Two Numbers
function addNumbers(a, b) {
  return a + b;
}
console.log(addNumbers(23, 40)); 



// Task 2: Check Even or Odd
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7)); 




// Task 3: Celsius to Fahrenheit
function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}
console.log(celsiusToFahrenheit(0)); 




// Task 4: Return Full Name
function fullName(first, last) {
  return first + " " + last;
}
console.log(fullName("Mati Ur Rehman", " Marwat"));



// Task 5: Square a Number
function square(num) {
  return num * num;
}
console.log(square(8)); 



// Task 6: Count Vowels
function countVowels(str) {
  let vowels = "aeiouAEIOU";
  let count = 0;
  for (let ch of str) {
    if (vowels.includes(ch)) count++;
  }
  return count;
}
console.log(countVowels("Hello")); 



// Task 7: Find Maximum of Three Numbers
function findMax(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}
console.log(findMax(3, 9, 5)); 




// Task 8: Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("abc")); 





// Task 9: Palindrome Check
function isPalindrome(word) {
  let w = word.toLowerCase();
  return w === w.split("").reverse().join("");
}
console.log(isPalindrome("Madam")); 







// Task 10: Factorial
function factorial(num) {
  let fact = 1;
  for (let i = 1; i <= num; i++) {
    fact *= i;
  }
  return fact;
}
console.log(factorial(5));




// Task 11: Largest Number in Array
function largestInArray(arr) {
  let max = arr[0];
  for (let n of arr) {
    if (n > max) max = n;
  }
  return max;
}
console.log(largestInArray([3, 7, 2, 9])); 




// Task 12: Return Even Numbers Only
function evenNumbers(arr) {
  return arr.filter(n => n % 2 === 0);
}
console.log(evenNumbers([1, 2, 3, 4 , 5, 6 , 7, 8 , 9, 10])); 



// Task 13: Sum of Array Numbers
function sumArray(arr) {
  let sum = 0;
  for (let n of arr) sum += n;
  return sum;
}
console.log(sumArray([1, 2, 3 , 4, 5, 6, 7, 8, 9, 10])); 



// Task 13: Calculate Discount Price
function discountPrice(price, discount) {
  return price - (price * discount) / 100;
}
console.log(discountPrice(100, 20));



// Task 14: Generate 4-Digit OTP
function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}
console.log(generateOTP()); 



// Task 15: Count Words in a Sentence
function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}
console.log(countWords(" Hello world ")); 




// Task 16: Student Grade Calculator
function calculateGrade(marks) {
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 50) return "C";
  else return "Fail";
}
console.log(calculateGrade(78));



// Task 17: Voting Eligibility
function votingEligibility(age) {
  return age >= 18 ? "Eligible" : "Not Eligible";
}
console.log(votingEligibility(17));
