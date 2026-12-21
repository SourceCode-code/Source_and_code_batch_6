// CLASS NOTES: JavaScript Classes

## Overview
A class is a blueprint or template used to create multiple objects with similar properties and methods. It defines the behavior of the object and objects represent its instances.

## Class vs Object
- **CLASS**: Blueprint/template (not an instance itself)
- **OBJECT**: Actual instance created from the blueprint

**Difference:**
| OBJECT | CLASS |
|--------|-------|
| let user={name:"username",password:"password"} | class ClassName {} |
| Concrete instance | Template/Blueprint |

## Constructor
A special method inside a class that:
- Is automatically called when we create a new object using the `new` keyword
- Is mainly used to initialize the properties of an object

**Syntax:**
```javascript
class ClassName {
    constructor(parameter) {
        // initialization code
    }
}
```

## Example: Creating Objects with Class
```javascript
class Details {
    constructor(fn, mn, ln) {
        this.fn = fn;
        this.mn = mn;
        this.ln = ln;
    }
}

let user_1 = new Details("jhon", "michel", "Doe");
console.log(user_1); 
// Output: Details { fn: 'jhon', mn: 'michel', ln: 'Doe' }
```

## Properties and Methods
- **Property**: Represents data or characteristics of an object (e.g., employee name, ID, department, salary)
- **Method**: A function defined inside a class that represents the behavior or action of an object (e.g., display details, calculate salary)

## Getters and Setters
- **Getter (get)**: Used to retrieve or read a property value
- **Setter (set)**: Used to update or modify the property value

**Example:**
```javascript
class BankAccount {
    constructor(balance) {
        this._balance = balance;  // Private-like property with underscore prefix
    }
    
    // Getter - check balance
    get balance() {
        return this._balance;
    }
    
    // Setter - update balance with validation
    set balance(amount) {
        if (amount < 0) {
            console.log("Balance cannot be negative");
        } else {
            this._balance = amount;
        }
    }
}

let acc = new BankAccount(1000);
console.log(acc.balance);  // 1000
acc.balance = 500;  // Updates to 500
console.log(acc.balance);  // 500
acc.balance = -100;   // "Balance cannot be negative" - not updated
console.log(acc.balance);  // Still 500
```

## Static Methods
Static methods belong to the class itself, not to individual objects. They are called using the class name directly.

**Example:**
```javascript
class UserInfo {
    constructor(fn, ln, age) {
        this.fn = fn;
        this.ln = ln;
        this.age = age;
    }
    
    showname() {
        console.log(`${this.fn} ${this.ln}`);
    }
    
    static showDate() {
        let date = new Date();
        console.log(`${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`);
    }
}

let obj_1 = new UserInfo("jhon", "doe", "24");
obj_1.showname();  // "jhon doe" (call on instance)
UserInfo.showDate();  // Current date (call on class)
```

## OOP Four Major Pillars
1. **Inheritance**: Ability to create a new class from an existing class
2. **Encapsulation**: Bundling data and methods that operate on that data within one unit
3. **Abstraction**: Hiding complex implementation details and showing only functionality
4. **Polymorphism**: One interface, multiple implementations (different classes can have methods with same name but different behavior)

## Important Notes
- A class is not itself an object, but it is a template from which we create objects
- Constructor is not automatically called when accessing the class directly - only when using `new` keyword
- Properties with underscore prefix (e.g., `_salary`) are convention for "private" properties
- Static methods are not applicable to instances of the class (only to the class itself)
- Use `instanceof` to check if an object was created by a particular constructor
- Classes are fundamental for Page Object Modeling (POM) in test automation