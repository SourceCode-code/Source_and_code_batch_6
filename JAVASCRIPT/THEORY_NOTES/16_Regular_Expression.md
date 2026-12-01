# Theory Notes: JavaScript Regular Expressions (Regex)

## Overview
A Regular Expression (Regex) is a pattern of characters that defines search patterns. It is used to match, find, validate, and manipulate strings.

## Real-World Uses
- Validation of email, phone, password
- Searching for patterns in large text (like Google search)
- Extract data and cleaning of data
- Parsing your data

## Creating a Regex

### Literal Syntax (Recommended)
```
/pattern/flags
```

Example:
```javascript
let reg = /siddhant/gi;
```

### Methods

#### `test(str)`
Returns `true` or `false` based on whether the pattern is found.

```javascript
let str_1 = " i am learning js and the topic for today is Regex in JS java";
let result = /js/gi;
console.log(result.test(str_1)); // true
```

#### `match(str)`
Returns an array of matches or null.

```javascript
let string = " hello my name is siddhant is 26 years old and i have 5 years of expereince";
console.log(string.match(/\d+/g)); // ['26', '5', '2021']
```

#### `search(str)`
Returns the index of the first match or `-1` if not found.

```javascript
let text = "Hello World";
console.log(text.search(/world/i)); // 6 (case insensitive)
```

#### `replace(str, replacement)`
Replaces matched substrings.

```javascript
let dirty_string = "h,!.el!.lo w'o.r,l!!!!!!!!!!!d my n!!!!!!ame is j.............ohn";
console.log(dirty_string.replace(/[,!.']/g, "")); // "hello world my name is john"
```

#### `matchAll(str)`
Returns an iterator of all matches.

```javascript
let allNumbers = "123 456 789".matchAll(/\d+/g);
for (let match of allNumbers) {
    console.log(match[0]); // 123, 456, 789
}
```

## Pattern Syntax

### Character Classes
- `\d` - matches any digit (0-9)
- `\D` - matches any non-digit
- `\w` - matches any word character (alphanumeric + underscore)
- `\W` - matches any non-word character
- `\s` - matches any whitespace character
- `\S` - matches any non-whitespace character

### Sets
- `[a-z]` - any lowercase letter
- `[A-Z]` - any uppercase letter
- `[a-zA-Z]` - any letter (uppercase or lowercase)
- `[0-9]` - any digit

### Shorthand Classes
- `.` - any character except newline

## Quantifiers
- `*` - zero or more (equivalent to `{0,}`)
- `+` - one or more
- `?` - zero or one (optional)
- `{n}` - exactly n times
- `{n,m}` - between n and m times

## Anchors
- `^` - matches the start of string
- `$` - matches the end of string

## Common Flags
- `g` - global search (find all matches, not just the first)
- `i` - case insensitive
- `m` - multiline mode

## Email Validation Example
```javascript
let gmail_reg = /^[a-zA-Z0-9]+@gmail\.com$/;
console.log(gmail_reg.test("hello@gmail.com")); // true
console.log(gmail_reg.test("bye@yahho.com")); // false
```

## Password Pattern
```javascript
let password_pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(password_pattern.test("abc123")); // false (needs uppercase)
console.log(password_pattern.test("Abc12345")); // true
```

## Aadhaar (ID) Validation
```javascript
let valid_ad_reg = /^[2-9][0-9]{3} ?[0-9]{4} ?[0-9]{4}$/;
console.log(valid_ad_reg.test("1234 5678 9123")); // false (starts with 1, should start with 2-9)
```

## String Cleaning
Remove specific characters from a string:
```javascript
let dirty_string = "h,!.el!.lo w'o.r,l!!!!!!!!!!!d my n!!!!!!ame is j.............ohn";
console.log(dirty_string.replace(/[,!.']/g, "")); // "hello world my name is john"
```

---

**Key Takeaways:**
- Regex is used for pattern matching, validation, and data manipulation
- Use literal syntax `/pattern/flags` for readability
- Common flags: `g` (global), `i` (case insensitive)
- Anchors `^` and `$` are used for start/end of string matching
- Character classes `\d`, `\w`, `\s` provide shortcuts for common patterns
- Quantifiers `*`, `+`, `?` control how many occurrences to match