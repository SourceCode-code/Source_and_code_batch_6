// =============================================================================
// 25_oops_Abstraction.js - JavaScript Abstraction Lecture Notes
// =============================================================================

// # 1. WHAT IS ABSTRACTION IN JAVASCRIPT?
// Abstraction is one of the four pillars of OOP.
// It hides unnecessary implementation details and exposes only essential features
// to the user. In simple words: The user knows WHAT an application does but does
// not need to know HOW it works internally.

// # 2. REAL-LIFE EXAMPLE – CAR
// Imagine you are driving a car:
// 1. Sit inside the car. 2. Press the Start button. 3. Put the car in Drive mode.
// 4. Press the accelerator. 5. Start driving.
// You don't need to know: How the engine starts, fuel injection, ECU, ignition system,
// transmission, air-fuel ratio, etc. This is called Abstraction.

// # 3. WHY DO WE USE ABSTRACTION?
// 1. Reduces Complexity: Users don't need to understand complicated internal implementations.
// 2. Easy to Use: Only essential functionalities are exposed.
// 3. Maintainability: Internal implementation can be changed without affecting users.
// 4. Security and Controlled Access: Internal operations and sensitive data can be hidden.
// 5. Code Organization: Separates what an object does from how it performs the operation.

// # 4. DOES JAVASCRIPT SUPPORT ABSTRACTION?
// JavaScript does not have a dedicated `abstract` keyword like Java or C#.
// However, we can achieve abstraction using:
// 1. Private Fields and Private Methods (`#`)
// 2. Closures
// 3. Modules
// 4. Public methods that expose controlled functionality

// =============================================================================
// # 5. ABSTRACTION USING PRIVATE METHODS
// In JavaScript, private fields and methods are declared using the `#` symbol.
// A private method or field can only be accessed from inside the class body.
// It cannot be directly accessed from outside the class.

// =============================================================================
// Car Abstraction Example using Private Methods

class Car {
  #verifyKeyOrUser() {
    console.log("Rider verified");
  }

  #startEngine() {
    console.log("Engine started");
  }

  #checkFuelLevel() {
    console.log("Fuel level: OK");
  }

  drive() {
    this.#verifyKeyOrUser();
    this.#startEngine();
    this.#checkFuelLevel();
    console.log("Car is ready to drive");
  }
}

// Usage
const bmw = new Car();
bmw.drive();

// Trying to access private method directly will cause SyntaxError
// bmw.#startEngine(); // Uncommenting this will cause an error

// =============================================================================
// # 6. ABSTRACTION USING A REAL-WORLD UPI EXAMPLE
// Imagine checking bank balance via UPI application.
// You don't need to know how the bank server communicates, how PIN is verified
// internally, or how the database retrieves balance.

// =============================================================================
// UPI Payment Abstraction Example

class UPI {
  #balance = 50000;

  #verifyUPIPin(pin) {
    if (pin === 1234) {
      console.log("UPI PIN verified");
      return true;
    }
    throw new Error("Invalid UPI PIN");
  }

  #fetchBalanceFromBank() {
    console.log("Connecting to bank server...");
    return this.#balance;
  }

  checkBalance(pin) {
    try {
      if (this.#verifyUPIPin(pin)) {
        const balance = this.#fetchBalanceFromBank();
        console.log(`Available Balance: ${balance}`);
      }
    } catch (error) {
      console.log(error.message);
    }
  }
}

// Usage
const phonePe = new UPI();
phonePe.checkBalance(1234);

// Trying to access private balance directly will cause SyntaxError
// console.log(phonePe.#balance); // Uncommenting this will cause an error

// =============================================================================
// # 7. ABSTRACTION USING CLOSURES
// A closure happens when an inner function remembers variables from its outer
// function, even after the outer function has finished executing.
// This is another way of achieving data hiding without classes.

// =============================================================================
// Bank Account using Closure

function BankAccount() {
  let balance = 5000; // Private variable - cannot be accessed directly

  return {
    deposit(amount) {
      if (amount > 0) {
        balance += amount;
        console.log("Amount deposited successfully");
      } else {
        console.log("Invalid deposit amount");
      }
    },

    withdraw(amount) {
      if (amount <= balance) {
        balance -= amount;
        console.log("Amount withdrawn successfully");
      } else {
        console.log("Insufficient balance");
      }
    },

    checkBalance() {
      console.log(`Available balance: ${balance}`);
    }
  };
}

// Usage
const account = BankAccount();
account.checkBalance(); // 5000
account.deposit(2000);
account.checkBalance(); // 7000
account.withdraw(1000);
account.checkBalance(); // 6000

// The `balance` variable is truly private - cannot be accessed from outside
// console.log(account.balance); // undefined

// =============================================================================
// # 8. ABSTRACTION USING MODULES
// Modules help organize code into separate files and can expose only selected
// functionality while keeping internal details private.

// Example module structure:
// File: payment.js
// function validatePayment() { console.log("Payment validated"); }
// function processPayment() { console.log("Payment processed successfully"); }
// export function makePayment() { validatePayment(); processPayment(); }
// // File: main.js
// // import { makePayment } from "./payment.js";
// // makePayment();

// =============================================================================




// =============================================================================
// # 9. DIFFERENCE BETWEEN ENCAPSULATION AND ABSTRACTION
// Students often get confused between these two concepts.
//
// Let's understand the difference.
//
// | Encapsulation | Abstraction |
// // |---|---|
// | Bundles data and methods together and controls access to data. | Hides unnecessary implementation details and exposes essential functionality. |
// | Focuses on protecting and controlling data access. | Focuses on hiding implementation complexity. |
// | Uses private fields, methods and controlled access. | Uses public interfaces, private methods, closures and modules. |
// | Example: Protecting bank balance. | Example: Checking balance without knowing the internal banking process. |
// //
// // ### Easy Way to Remember
//
// **Encapsulation:** How do I protect my data?
//
// **Abstraction:** How do I hide unnecessary implementation details?
//
//
// ## 10. ABSTRACTION IN AUTOMATION TESTING
//
// As automation testers, we also use abstraction while designing frameworks.
//
// Consider a Playwright automation framework.
//
// When we write:
//
// ```javascript
//
// await page.goto("https://example.com");
//
// await page.locator("#username").fill("admin");
//
// await page.locator("#password").fill("admin123");
//
// await page.locator("#login").click();
//
// ```
//
// We use Playwright's public APIs.
//
// We don't need to understand all the internal browser communication, event processing and protocol implementation.
//
// Playwright provides a simple interface to perform complex browser operations.
//
// We can also create our own abstraction layer using Page Object Model.
//
// ### Example – Login Page
//
// ```javascript
//
// class LoginPage {
//
//     constructor(page) {
//
//         this.page = page;
//
//         this.username = page.locator("#username");
//
//         this.password = page.locator("#password");
//
//         this.loginButton = page.locator("#login");
//
//     }
//
//     async login(username, password) {
//
//         await this.username.fill(username);
//
//         await this.password.fill(password);
//
//         await this.loginButton.click();
//
//     }
//
// }
// ```
//
// ### Test File
//
// ```javascript
//
// import { test, expect } from '@playwright/test';
//
// test("Verify Login", async ({ page }) => {
//
//     const loginPage = new LoginPage(page);
//
//     await page.goto("https://example.com/login");
//
//     await loginPage.login("admin", "admin123");
//
//     await expect(page.locator("#dashboard")).toBeVisible();
//
// });
// ```
//
// ### What Did We Achieve?
//
// Instead of writing all the login steps repeatedly in every test, we created one reusable method:
//
// ```javascript
//
// await loginPage.login("admin", "admin123");
//
// ```
//
// The test only needs to know what operation to perform.
//
// The internal implementation is managed inside LoginPage.
//
// **This is abstraction in practical automation framework design.**
//
//
// ## 11. IMPORTANT INTERVIEW QUESTIONS
//
// 1. What is abstraction in JavaScript?
// 2. What is the purpose of abstraction?
// 3. Does JavaScript support an abstract keyword?
// 4. How can we achieve abstraction in JavaScript?
// 5. What are private methods in JavaScript?
// 6. What is the purpose of the # symbol?
// 7. Can we access private methods outside a class?
// 8. What is the difference between public and private methods?
// 9. What is a closure?
// 10. How can closures help achieve data hiding?
// 11. What is the difference between encapsulation and abstraction?
// 12. How do modules help with abstraction?.
// 13. How is abstraction used in Playwright automation?
// 14. How does the Page Object Model help hide implementation details?
//
//
// ## 12. STUDENT PRACTICE ASSIGNMENTS
//
// ### Assignment 1 – Car Abstraction
//
// Create a Car class.
//
// Private methods:
// - verifyKey()
// - startEngine()
// - checkFuel()
//
// Public method:
// - drive()
//
// When the user calls drive(), all private methods should execute internally.
//
// ### Assignment 2 – UPI Application
//
// Create a UPI class.
//
// Requirements:
//
// 1. Create a private balance variable.
// 2. Create a private method to verify the UPI PIN.
// 3. Create a private method to fetch the balance.
// 4. Create a public method called checkBalance()..
// 5. The user should only be able to access the balance through checkBalance() after successful PIN verification.
// 6. Handle invalid PIN scenarios.
//
// ### Assignment 3 – Bank Account
//
// Create a BankAccount class.
//
// Requirements:
//
// 1. Store balance as a private property.
// 2. Create a private method to validate transactions.
// 3. Create public methods:
//    - deposit()
//    - withdraw()
//    - checkBalance()
// 4. Do not allow direct access to the balance.
//
// ### Assignment 4 – Automation Framework
//
// Create a LoginPage class.
//
// Requirements:
//
// 1. Create private methods to enter username and password.
// 2. Create a private method to click the login button.
// 3. Create a public method called login()..
// 4. The test should only call login() to perform the complete login operation.
//
// //
//
// ## 13. FINAL REVISION – GOLDEN RULES
//
// 1. Abstraction is one of the four pillars of OOP.
// 2. Abstraction hides unnecessary implementation details.
// 3. It exposes only essential functionality.
// 4. JavaScript does not have a dedicated abstract keyword.
// 5. Private fields and methods use the # symbol.
// 6. Private members cannot be directly accessed outside their class.
// 7. Closures can be used for data hiding.
// 8. Modules help expose only selected functionality.
// 9. Encapsulation focuses on controlling access to data.
// 10. Abstraction focuses on hiding implementation complexity.
//
// **Remember this example:**
//
// Car → Press Start → Drive.
//
// You know WHAT to do, but you don't need to know HOW the engine works internally.
//
// That is Abstraction. 


// PRIVATE METHODS  -- a method which accessable only inside in class 
// it is defined using #
//  */


class CAR {
    #verifyKeyorUser() {
        console.log("rider verified")
    }

    #startENgine() {
        console.log("engine has started ")
    }

    drive() {
        this.#verifyKeyorUser()
        this.#startENgine()
        console.log("car is ready to drive")
    }
}


let BMW = new CAR()

BMW.drive()


/*
IMPORTANT 

private methods are hidden form outside access
public methods provides controlled access to internal function
private method can be called form other methods inside the same class

*/


//imagine you have check your bank balance through upi 

// 1 open application  
// 2 select check balance
// enter upi pin
// the appliction veryfy your pin 
// app will commiunicate with bank 
// display your balance 



class UPI {
    #balance = 50000

    #verifyUPIPIN(pin) {
        if (pin == 1234) {
            console.log("pin verified")
            return true
        }
        throw new Error("Invalaid UPI PIN")
    }

    #fetchBalanceFromBank() {
        console.log("connecting to bank ")
        return this.#balance
    }

    checkBalance(pin) {
        try {
            if (this.#verifyUPIPIN(pin)) {
                let balance = this.#fetchBalanceFromBank()
                console.log(`avaiable balance ; ${balance}`)

            }
        }
        catch (error) {
            console.log(error.message)
        }


    }

}

// const phonePe = new UPI()

// phonePe.checkBalance(1234)



/*
ABSTRACTION USING CLOSURES 

CLOSURE -> a closure happens when an innner function remeber varaibles form its outer function, even after the outer has 
finsehd it exceution 


example  using a bank account 

user permission 
1 deposit money 
2 withdraw money 
3 check the balance 
*/


function BANKACCOUNT() {
    let balance = 5000
    return {
        deposit(amount) {
            balance += amount
            console.log(`amount deposited`)
        },
        withdraw(amount){
            if(amount<=balance){
                balance-=amount
                console.log(` amount withdarwn successfully`)
            }else{
                console.log("Insuffienct balance")
            }
        },
        checkbalance(){
            console.log(`avaiable balance ; ${balance}`)
        }

    }

}

// const account = BANKACCOUNT()

account.checkbalance() //5000
account.deposit(5000)//10000
account.checkbalance()//10000
account.withdraw(10000)
account.checkbalance()//0
account.withdraw(10000)

account.checkbalance()



// abstraction thorugh modeluce 



//
// ## 9. DIFFERENCE BETWEEN ENCAPSULATION AND ABSTRACTION
//
// Students often get confused between these two concepts.
//
// Let's understand the difference.
//
// | Encapsulation | Abstraction |
// |---|---|
// | Bundles data and methods together and controls access to data. | Hides unnecessary implementation details and exposes essential functionality. |
// | Focuses on protecting and controlling data access. | Focuses on hiding implementation complexity. |
// | Uses private fields, methods and controlled access. | Uses public interfaces, private methods, closures and modules. |
// | Example: Protecting bank balance. | Example: Checking balance without knowing the internal banking process. |
//
// ### Easy Way to Remember
//
// **Encapsulation:** How do I protect my data?
//
// **Abstraction:** How do I hide unnecessary implementation details?
//
//
// ## 10. ABSTRACTION IN AUTOMATION TESTING
//
// As automation testers, we also use abstraction while designing frameworks.
//
// Consider a Playwright automation framework.
//
// When we write:
//
// ```javascript
//
// await page.goto("https://example.com");
//
// await page.locator("#username").fill("admin");
//
// await page.locator("#password").fill("admin123");
//
// await page.locator("#login").click();
//
// ```
//
// We use Playwright's public APIs.
//
// We don't need to understand all the internal browser communication, event processing and protocol implementation.
//
// Playwright provides a simple interface to perform complex browser operations.
//
// We can also create our own abstraction layer using Page Object Model.
//
// ### Example – Login Page
//
// ```javascript
//
// class LoginPage {
//
//     constructor(page) {
//
//         this.page = page;
//
//         this.username = page.locator("#username");
//
//         this.password = page.locator("#password");
//
//         this.loginButton = page.locator("#login");
//
//     }
//
//     async login(username, password) {
//
//         await this.username.fill(username);
//
//         await this.password.fill(password);
//
//         await this.loginButton.click();
//
//     }
//
// }
// ```
//
// ### Test File
//
// ```javascript
//
// import { test, expect } from '@playwright/test';
//
// test("Verify Login", async ({ page }) => {
//
//     const loginPage = new LoginPage(page);
//
//     await page.goto("https://example.com/login");
//
//     await loginPage.login("admin", "admin123");
//
//     await expect(page.locator("#dashboard")).toBeVisible();
//
// });
// ```
//
// ### What Did We Achieve?
//
// Instead of writing all the login steps repeatedly in every test, we created one reusable method:
//
// ```javascript
//
// await loginPage.login("admin", "admin123");
//
// ```
//
// The test only needs to know what operation to perform.
//
// The internal implementation is managed inside LoginPage.
//
// **This is abstraction in practical automation framework design.**
//
//
// ## 11. IMPORTANT INTERVIEW QUESTIONS
//
// 1. What is abstraction in JavaScript?
// 2. What is the purpose of abstraction?
// 3. Does JavaScript support an abstract keyword?
// 4. How can we achieve abstraction in JavaScript?
// 5. What are private methods in JavaScript?
// 6. What is the purpose of the # symbol?
// 7. Can we access private methods outside a class?
// 8. What is the difference between public and private methods?
// 9. What is a closure?
// 10. How can closures help achieve data hiding?
// 11. What is the difference between encapsulation and abstraction?
// 12. How do modules help with abstraction?
// 13. How is abstraction used in Playwright automation?
// 14. How does the Page Object Model help hide implementation details?
//
//
// ## 12. STUDENT PRACTICE ASSIGNMENTS
//
// ### Assignment 1 – Car Abstraction
//
// Create a Car class.
//
// Private methods:
// - verifyKey()
// - startEngine()
// - checkFuel()
//
// Public method:
// - drive()
//
// When the user calls drive(), all private methods should execute internally.
//
// ### Assignment 2 – UPI Application
//
// Create a UPI class.
//
// Requirements:
//
// 1. Create a private balance variable.
// 2. Create a private method to verify the UPI PIN.
// 3. Create a private method to fetch the balance.
// 4. Create a public method called checkBalance().
// 5. The user should only be able to access the balance through checkBalance() after successful PIN verification.
// 6. Handle invalid PIN scenarios.
//
// ### Assignment 3 – Bank Account
//
// Create a BankAccount class.
//
// Requirements:
//
// 1. Store balance as a private property.
// 2. Create a private method to validate transactions.
// 3. Create public methods:
//    - deposit()
//    - withdraw()
//    - checkBalance()
// 4. Do not allow direct access to the balance.
//
// ### Assignment 4 – Automation Framework
//
// Create a LoginPage class.
//
// Requirements:
//
// 1. Create private methods to enter username and password.
// 2. Create a private method to click the login button.
// 3. Create a public method called login().
// 4. The test should only call login() to perform the complete login operation.
//
//
// ## 13. FINAL REVISION – GOLDEN RULES
//
// 1. Abstraction is one of the four pillars of OOP.
// 2. Abstraction hides unnecessary implementation details.
// 3. It exposes only essential functionality.
// 4. JavaScript does not have a dedicated abstract keyword.
// 5. Private fields and methods use the # symbol.
// 6. Private members cannot be directly accessed outside their class.
// 7. Closures can be used for data hiding.
// 8. Modules help expose only selected functionality.
// 9. Encapsulation focuses on controlling access to data.
// 10. Abstraction focuses on hiding implementation complexity.
//
// **Remember this example:**
//
// Car → Press Start → Drive.
//
// You know WHAT to do, but you don't need to know HOW the engine works internally.
//
// That is Abstraction.
