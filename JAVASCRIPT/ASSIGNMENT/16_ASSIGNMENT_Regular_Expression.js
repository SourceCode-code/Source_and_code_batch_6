// ASSIGNMENT: JavaScript Regular Expressions (Lecture 16)

// ============================================================
// Q1: Email Validation
// ============================================================
// Write a regex pattern to validate email addresses.
// The pattern should:
// - Allow letters (both uppercase and lowercase), numbers, underscores, and dots before @
// - Require @gmail.com or @yahoo.com or @outlook.com domains
// - Be case-insensitive for the domain part

// Write your regex pattern below:
const emailPattern = /^[\w\.]+@(gmail|yahoo|outlook)\.com$/i;

// Test cases
const validEmails = [
  "user.name@gmail.com",
  "john_doe@yahoo.com", 
  "test123@outlook.com"
];

const invalidEmails = [
  "user@.com",
  "@gmail.com",
  "user.name@invalid.com",
  "test@hotmail.com"
];

console.log("=== Q1: Email Validation ===");
console.log("Valid emails:");
validEmails.forEach(email => {
  console.log(`  ${email}: ${emailPattern.test(email)}`);
});

console.log("\nInvalid emails:");
invalidEmails.forEach(email => {
  console.log(`  ${email}: ${emailPattern.test(email)}`);
});

// ============================================================
// Q2: Password Validation
// ============================================================
// Write a regex pattern to validate passwords.
// The pattern should:
// - Require at least 8 characters
// - Must contain at least one lowercase letter
// - Must contain at least one uppercase letter  
// - Must contain at least one digit

// Write your regex pattern below:
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// Test cases
const validPasswords = [
  "Strong123",
  "MyPass@word", 
  "Abc12345",
  "Password123!"
];

const invalidPasswords = [
  "weak",
  "WEAK", 
  "weak123", 
  "Weak"
];

console.log("\n=== Q2: Password Validation ===");
console.log("Valid passwords:");
validPasswords.forEach(pwd => {
  console.log(`  "${pwd}": ${passwordPattern.test(pwd)}`);
});

console.log("\nInvalid passwords:");
invalidPasswords.forEach(pwd => {
  console.log(`  "${pwd}": ${passwordPattern.test(pwd)}`);
});

// ============================================================
// Q3: Aadhaar Number Validation (Indian ID)
// ============================================================
// Write a regex pattern to validate Indian Aadhaar numbers.
// Format: XXXX XXXX XXXX (12 digits with spaces)
// First digit must be from 2-9 (cannot start with 0 or 1)

// Write your regex pattern below:
const aadhaarPattern = /^[2-9][0-9]{3} ?[0-9]{4} ?[0-9]{4}$/;

// Test cases
const validAadhaar = [
  "2345 6789 0123",
  "9876 5432 1098"
];

const invalidAadhaar = [
  "1234 5678 9123",
  "0234 5678 9123", 
  "123456789123",
  "234567890123"
];

console.log("\n=== Q3: Aadhaar Validation ===");
console.log("Valid Aadhaar numbers:");
validAadhaar.forEach(aadhaar => {
  console.log(`  ${aadhaar}: ${aadhaarPattern.test(aadhaar)}`);
});

console.log("\nInvalid Aadhaar numbers:");
invalidAadhaar.forEach(aadhaar => {
  console.log(`  ${aadhaar}: ${aadhaarPattern.test(aadhaar)}`);
});

// ============================================================
// Q4: Extract Numbers from String
// ============================================================
// Extract all numbers from: " hello my name is siddhant is 26 years old and i have 5 years of experience "
// Expected: ['26', '5']

const string = " hello my name is siddhant is 26 years old and i have 5 years of experience ";
const numbers = string.match(/\d+/g);

console.log("\n=== Q4: Extract Numbers ===");
console.log(`String: "${string}"`);
console.log(`Extracted numbers: ${numbers}`);

// ============================================================
// Q5: Count Vowels in String
// ============================================================
// Count vowels (a, e, i, o, u) case-insensitive

const vowelsString = " hello my name is sIddhant is 26 years old and i have 5 years of experience ";
const vowelCount = vowelsString.match(/[aeiou]/gi).length;

console.log("\n=== Q5: Count Vowels ===");
console.log(`Vowel count: ${vowelCount}`);

// ============================================================
// Q6: Clean Text (Remove unwanted characters)
// ============================================================
// Remove characters: , ! . ' from: "h,!.el!.lo w'o.r,l!!!!!!!!!!!d my n!!!!!!ame is j.............ohn"
// Expected: "hello world my name is john"

const dirty_string = "h,!.el!.lo w'o.r,l!!!!!!!!!!!d my n!!!!!!ame is j.............ohn";
const clean_string = dirty_string.replace(/[,!.']/g, "");

console.log("\n=== Q6: Clean Text ===");
console.log(`Clean string: "${clean_string}"`);

// ============================================================
// Q7: Find and Replace Digits
// ============================================================
// Replace all digits in "Hello123 World456" with "#"
// Expected: "Hello### World###"

const phrase = "Hello123 World456";
const replaced = phrase.replace(/\d/g, "#");

console.log("\n=== Q7: Find and Replace ===");
console.log(`Replaced: "${replaced}"`);

// ============================================================
// Q8: Phone Number Validation (Optional)
// ============================================================
// Match Indian phone numbers: 10 digits starting with 7, 8, or 9

console.log("\n=== Q8: Phone Validation ===");
// const phonePattern = /^[7-9]\d{9}$/;
// console.log("9876543210:", phonePattern.test("9876543210"));
// console.log("1234567890:", phonePattern.test("1234567890"));

// ============================================================
// END OF ASSIGNMENT 16
// ============================================================