# JAVASCRIPT INTERVIEW QUESTION BANK
## For Students — Advanced & Comprehensive
**Source & Code Batch** | Target Role: Junior Developer / Automation Tester (JS)
**Format:** Theory + Code Prediction + Coding Challenges + Scenario-Based
**Total Questions:** 100+ | Difficulty: Beginner → Advanced → Expert

---

## TABLE OF CONTENTS

| Section | Topic | Questions | Difficulty |
|---------|-------|-----------|------------|
| 1 | JavaScript Fundamentals | Q1–Q15 | Beginner |
| 2 | ES6+ Modern JavaScript | Q16–Q30 | Intermediate |
| 3 | Functions & Scope | Q31–Q45 | Intermediate |
| 4 | Objects & Prototypal Inheritance | Q46–Q60 | Intermediate → Advanced |
| 5 | Asynchronous JavaScript | Q61–Q75 | Advanced |
| 6 | The Event Loop & Runtime | Q76–Q85 | Advanced |
| 7 | Arrays & Advanced Iteration | Q86–Q95 | Intermediate → Advanced |
| 8 | DOM & Browser APIs | Q96–Q105 | Intermediate |
| 9 | Error Handling & Debugging | Q106–Q110 | Intermediate |
| 10 | Code Prediction (Output) | Q111–Q130 | All Levels |
| 11 | Coding Challenges (Write Code) | Q131–Q150 | All Levels |
| 12 | Scenario-Based / Practical | Q151–Q165 | Advanced → Expert |
| 13 | Answer Key & Model Answers | — | — |
| 14 | Evaluation Rubric | — | — |

---

## SECTION 1: JAVASCRIPT FUNDAMENTALS (Q1–Q15)

### Q1. What is JavaScript, and how is it different from Java?
**Expected Answer:** JavaScript is a high-level, interpreted, multi-paradigm scripting language primarily used for web development. Despite the similar name, it is **not related to Java**. Java is a compiled, statically-typed, class-based OOP language that runs on the JVM. JavaScript is dynamically typed, prototype-based, and runs in the browser (or Node.js runtime).

---

### Q2. What are the data types in JavaScript? Distinguish between primitive and non-primitive types.
**Expected Answer:**
- **Primitives (immutable, stored on stack):** `String`, `Number`, `BigInt`, `Boolean`, `Undefined`, `Null`, `Symbol`
- **Non-primitives / Reference types (mutable, stored on heap):** `Object`, `Array`, `Function`, `Date`, `RegExp`, `Map`, `Set`, `WeakMap`, `WeakSet`

**Key difference:** Primitives are compared by value; objects are compared by reference.

---

### Q3. What is the difference between `null` and `undefined`?
**Expected Answer:**
- `undefined`: A variable declared but not assigned a value; also returned when accessing a non-existent object property or array index. `typeof undefined === "undefined"`
- `null`: An assignment value representing "no value" or "empty." It is explicitly set by the programmer. `typeof null === "object"` (a long-standing JS bug/quirk).
- `null == undefined` is `true` (loose equality), but `null === undefined` is `false` (strict equality).

---

### Q4. What is the difference between `==` and `===`?
**Expected Answer:**
- `==` (Loose/Abstract Equality): Performs type coercion before comparing. Example: `5 == "5"` → `true`.
- `===` (Strict Equality): Compares both value AND type without coercion. Example: `5 === "5"` → `false`.
- **Best Practice:** Always use `===` and `!==` to avoid unexpected coercion bugs.

---

### Q5. Explain type coercion with examples.
**Expected Answer:** Type coercion is the automatic or implicit conversion of values from one data type to another.
- **Implicit:** `"5" + 1` → `"51"` (number coerced to string); `5 + "5"` → `"55"`; `true + 1` → `2` (boolean coerced to number).
- **Explicit:** `String(123)`, `Number("123")`, `Boolean(1)`.
- **Gotchas:** `[] + []` → `""`; `[] + {}` → `"[object Object]"`; `{}` + `[]` → `0` (in some contexts).

### Q6. What is hoisting in JavaScript?
**Expected Answer:** Hoisting is JavaScript's default behavior of moving declarations to the top of their scope during the compilation phase, before code execution.
- `var` declarations are hoisted and initialized with `undefined`.
- `function` declarations are fully hoisted (the entire function body).
- `let` and `const` declarations are hoisted but **not initialized** (Temporal Dead Zone — accessing them before declaration throws `ReferenceError`).

**Example:**
```js
console.log(a); // undefined (hoisted)
var a = 5;
console.log(b); // ReferenceError (TDZ)
let b = 10;
```

---

### Q7. What is the Temporal Dead Zone (TDZ)?
**Expected Answer:** The TDZ is the period between entering scope and the declaration of a `let` or `const` variable where the variable exists but cannot be accessed. Accessing it throws a `ReferenceError`. This prevents usage before initialization and helps catch bugs early.

---

### Q8. What is the difference between `var`, `let`, and `const`?
| Feature | `var` | `let` | `const` |
|---------|-------|-------|---------|
| Scope | Function scope | Block scope | Block scope |
| Hoisting | Yes (initialized as `undefined`) | Yes (TDZ) | Yes (TDZ) |
| Reassignment | Allowed | Allowed | Not allowed |
| Redeclaration | Allowed | Not allowed | Not allowed |
| Can be declared without init? | Yes | Yes | No (must initialize) |

---

### Q9. What are truthy and falsy values in JavaScript?
**Expected Answer:** Falsy values (evaluate to `false` in boolean context): `false`, `0`, `""` (empty string), `null`, `undefined`, `NaN`, `0n` (BigInt zero). Everything else is truthy, including `"0"`, `"false"`, `[]`, `{}`, and all objects.

---

### Q10. What is `NaN`? How do you check for it?
**Expected Answer:** `NaN` stands for "Not-a-Number." It is a special numeric value resulting from invalid math operations (e.g., `0/0`, `parseFloat("hello")`, `Math.sqrt(-1)`).
- `typeof NaN === "number"`
- `NaN !== NaN` (always true — NaN is not equal to itself)
- Check with: `Number.isNaN(value)` (recommended) or `isNaN(value)` (legacy, coerces first)

### Q11. What is the `this` keyword in JavaScript?
**Expected Answer:** `this` refers to the execution context of a function. Its value depends on how the function is called:
- **Global context:** `this` is `window` (browser) or `global` (Node.js).
- **Object method:** `this` is the object the method belongs to.
- **Constructor:** `this` is the new instance being created.
- **Arrow functions:** `this` is lexically inherited (cannot be changed).
- **Explicit binding:** `.call()`, `.apply()`, `.bind()` can set `this` manually.

---

### Q12. What is the difference between `call`, `apply`, and `bind`?
**Expected Answer:** All three are used to explicitly set the `this` context of a function.
- `call(thisArg, arg1, arg2, ...)`: Invokes the function immediately with `this` set and arguments passed individually.
- `apply(thisArg, [argsArray])`: Invokes the function immediately with `this` set and arguments passed as an array.
- `bind(thisArg)`: Returns a **new function** with `this` permanently bound; does not invoke immediately.

---

### Q13. What is strict mode (`'use strict'`) and why use it?
**Expected Answer:** Strict mode is a way to opt into a restricted variant of JavaScript. It:
- Prevents accidental globals (assigning to undeclared variables throws an error).
- Disallows duplicate parameter names.
- Makes `this` `undefined` in standalone functions (instead of `window`).
- Throws errors on otherwise silent failures (e.g., assigning to read-only properties).
- **Best Practice:** Always include `'use strict';` at the top of scripts or modules.

---

### Q14. What is the difference between `null`, `undefined`, and "not declared"?
**Expected Answer:**
- **Not declared:** Variable never existed; accessing it throws `ReferenceError` (unless checked with `typeof`).
- **`undefined`:** Variable declared but never assigned.
- **`null`:** Variable explicitly assigned to represent empty/intentional absence of value.

---

### Q15. What are the differences between JavaScript and other programming languages (e.g., Python/Java)?
**Expected Answer:** JavaScript is single-threaded, event-driven, non-blocking (asynchronous callback model), prototype-based (not class-based historically), dynamically typed, and runs natively in browsers via the V8 engine (Chrome) or SpiderMonkey (Firefox). It uses an event loop instead of multi-threading for concurrency.


---

## SECTION 2: ES6+ MODERN JAVASCRIPT (Q16–Q30)

### Q16. What are arrow functions, and how do they differ from regular functions?
**Expected Answer:** Arrow functions (`=>`) are a concise syntax for writing functions. Key differences:
- **No own `this`:** Inherit `this` lexically from the surrounding scope.
- **No `arguments` object:** Use rest parameters instead.
- **Cannot be used as constructors:** No `[[Construct]]`; cannot use `new`.
- **No `super` or `new.target` bindings of their own.**
- **Always anonymous** (unless assigned to a variable).

**Example:**
```js
const add = (a, b) => a + b;
// Equivalent to: function add(a, b) { return a + b; }
```

---

### Q17. What are template literals? Give examples.
**Expected Answer:** Template literals use backticks (`` ` ``) instead of quotes. They allow:
- **String interpolation:** `` `Hello ${name}` ``
- **Multi-line strings** without `\n`
- **Tagged templates** for advanced parsing
- **Expression embedding:** `${expression}` is evaluated and inserted.

---

### Q18. What is destructuring? Show array and object destructuring examples.
**Expected Answer:** Destructuring is extracting values from arrays or properties from objects into distinct variables.

```js
// Array destructuring
const [a, b, c] = [1, 2, 3];
const [first, , third] = [10, 20, 30]; // skip middle

// Object destructuring
const user = { name: "Alice", age: 25, city: "NYC" };
const { name, age } = user;
// With renaming: const { name: userName, age: userAge } = user;
// With defaults: const { role = "guest" } = user;

// Nested destructuring
const { profile: { email } } = user;
```

---

### Q19. What are rest parameters and spread syntax? How are they different?
**Expected Answer:**
- **Rest (`...`):** Collects multiple elements into a single array. Used in function parameters or destructuring.
  ```js
  function sum(...numbers) { return numbers.reduce((a, b) => a + b, 0); }
  const [first, ...rest] = [1, 2, 3, 4];
  ```
- **Spread (`...`):** Expands an iterable into individual elements. Used in function calls, array literals, object literals.
  ```js
  const arr1 = [1, 2];
  const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]
  foo(...arr1); // same as foo(1, 2)
  ```

**Key distinction:** Rest **gathers** (creates array); spread **spreads** (expands).

---

### Q20. What are default parameters? Give an example.
**Expected Answer:** Default parameters allow function parameters to have default values if no argument or `undefined` is passed.
```js
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
greet();        // "Hello, Guest!"
greet("Alice"); // "Hello, Alice!"
```
Note: `null` does **not** trigger the default (only `undefined` does).

---

### Q21. What are `Map` and `Set`? How do they differ from `Object` and `Array`?
**Expected Answer:**
- **`Map`:** Key-value pairs where keys can be any type (objects, functions, NaN). Maintains insertion order. Has `.size` property. Better for frequent add/remove. Use when keys are dynamic/unknown.
- **`Set`:** Collection of unique values. No duplicates. Maintains insertion order. Use for deduplication.
- **`Object` vs `Map`:** Objects have prototype chain (potential key collisions); keys are usually strings/symbols. Maps are more performant for frequent modifications and have direct size.
- **`Array` vs `Set`:** Arrays allow duplicates and have index access; Sets enforce uniqueness and have no index access.

---

### Q22. What are `WeakMap` and `WeakSet`? When would you use them?
**Expected Answer:** Weak collections hold **weak references** to their keys/elements, meaning they don't prevent garbage collection.
- **`WeakMap`:** Keys must be objects. Key objects can be garbage collected if no other references exist. Use for private data / metadata associated with DOM nodes or objects without preventing GC.
- **`WeakSet`:** Values must be objects. Use for marking objects (e.g., "already processed") without keeping them alive.
- No `.size`, no iteration, no `.clear()`.

### Q23. What are Promises? Explain the three states.
**Expected Answer:** A Promise represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
- **States:**
  1. **Pending:** Initial state, neither fulfilled nor rejected.
  2. **Fulfilled:** Operation completed successfully; `.then()` handler runs.
  3. **Rejected:** Operation failed; `.catch()` handler runs.
- **Immutable:** Once settled (fulfilled/rejected), state cannot change.

```js
const p = new Promise((resolve, reject) => {
  if (success) resolve(value);
  else reject(error);
});
```

---

### Q24. What is `async/await`? How does it relate to Promises?
**Expected Answer:** `async/await` is syntactic sugar over Promises that makes asynchronous code look synchronous.
- `async` keyword before a function makes it return a Promise implicitly.
- `await` pauses execution until the Promise settles, then resolves to its value (or throws if rejected).
- Must be used inside an `async` function (or at top level in ES modules).
- Error handling via `try/catch` instead of `.catch()`.

---

### Q25. What is the difference between `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`?
**Expected Answer:**
| Method | Behavior | Resolves when | Rejects when |
|--------|----------|---------------|--------------|
| `Promise.all([...])` | All promises | All fulfill | Any rejects (immediately) |
| `Promise.allSettled([...])` | All promises | All settle (fulfill OR reject) | Never rejects |
| `Promise.race([...])` | First promise | First settles (fulfill OR reject) | First rejects |
| `Promise.any([...])` | First fulfilled promise | First fulfills | All reject (AggregateError) |

---

### Q26. What are modules (`import`/`export`) in JavaScript?
**Expected Answer:** ES modules allow splitting code into multiple files with explicit exports and imports.
- **Named exports:** `export const foo = ...` → `import { foo } from './file.js'`
- **Default export:** `export default ...` → `import foo from './file.js'`
- **Namespace import:** `import * as mod from './file.js'`
- **Re-export:** `export { foo } from './file.js'`
- Modules are always in strict mode, have their own scope, and are singletons (cached after first import).

---

### Q27. What are Symbols? Give a use case.
**Expected Answer:** `Symbol` is a primitive type that creates unique, immutable identifiers. Use cases:
- **Object property keys** that won't collide with other keys (useful for libraries/frameworks).
- **Well-known symbols:** `Symbol.iterator`, `Symbol.toStringTag`, `Symbol.hasInstance`, `Symbol.species`.
- **Private-ish properties:** Not truly private, but not enumerable via `Object.keys()` or `for...in`.

```js
const id = Symbol('id');
const user = { name: "Alice", [id]: 123 };
```

---

### Q28. What are Generators? What is `yield`?
**Expected Answer:** Generator functions (`function*`) can pause and resume execution. They return a Generator object.
- `yield` pauses the function and returns a value.
- `.next()` resumes execution and can pass a value back in.
- Useful for iterators, async flow control (before async/await), and infinite sequences.

```js
function* idGenerator() {
  let i = 0;
  while (true) yield i++;
}
const gen = idGenerator();
gen.next().value; // 0
gen.next().value; // 1
```

---

### Q29. What are Proxies and Reflect?
**Expected Answer:**
- **`Proxy`:** Wraps an object and intercepts fundamental operations (property access, assignment, function invocation, etc.) via "traps" (`get`, `set`, `apply`, `deleteProperty`, `has`, etc.). Used for validation, logging, data binding, virtualization.
- **`Reflect`:** Provides static methods for the same operations as Proxy traps, in a functional form. Often used inside Proxy traps to forward the default behavior.

---

### Q30. What are BigInts? When would you use them?
**Expected Answer:** `BigInt` is a primitive for representing integers larger than `2^53 - 1` (`Number.MAX_SAFE_INTEGER`). Created by appending `n` to an integer or using `BigInt()`.
```js
const big = 9007199254740993n;
const big2 = BigInt(9007199254740993);
```
Cannot mix BigInts and Numbers in arithmetic without explicit conversion. Use for high-precision IDs, timestamps, financial calculations involving huge integers.


---

## SECTION 3: FUNCTIONS & SCOPE (Q31–Q45)

### Q31. What is a closure? Give a practical example.
**Expected Answer:** A closure is a function that remembers and has access to variables from its outer (enclosing) scope even after the outer function has returned. The inner function "closes over" the outer variables.

```js
function counter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
const c = counter();
c(); // 1
c(); // 2
```
**Use cases:** Data privacy (module pattern), function factories, event handlers, memoization, React `useState` hooks.

---

### Q32. What is scope in JavaScript? Explain global, function, and block scope.
**Expected Answer:**
- **Global scope:** Variables declared outside any function/block; accessible everywhere (`window` in browser).
- **Function scope:** Variables declared with `var` inside a function are only accessible within that function.
- **Block scope:** Variables declared with `let`/`const` inside `{}` (if, for, while, block) are only accessible within that block.

---

### Q33. What is lexical scoping?
**Expected Answer:** Lexical (static) scoping means that a function's access to variables is determined by where the function is **defined** in the source code, not where it is called. Nested functions have access to variables declared in their outer scope.

---

### Q34. What is the difference between a function declaration and a function expression?
**Expected Answer:**
- **Function declaration:** `function foo() {}` — hoisted entirely; can be called before definition.
- **Function expression:** `const foo = function() {}` — not hoisted (variable is hoisted but assignment happens at runtime); must be defined before use.
- **Named function expression:** `const foo = function bar() {}` — `bar` is only accessible inside the function itself (useful for recursion).

---

### Q35. What is an IIFE (Immediately Invoked Function Expression)? Why use it?
**Expected Answer:** An IIFE is a function that executes immediately after it is defined.
```js
(function() {
  // code that runs immediately
})();
```
**Purpose:** Creates a private scope, avoids polluting the global namespace, encapsulates variables (module pattern before ES6 modules).

### Q36. What is currying? Show an example.
**Expected Answer:** Currying is transforming a function with multiple arguments into a sequence of functions, each taking a single argument.
```js
// Normal
function add(a, b, c) { return a + b + c; }

// Curried
function add(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}
// Or with arrow functions:
const add = a => b => c => a + b + c;

add(1)(2)(3); // 6
```
**Use case:** Partial application, creating specialized functions from general ones.

---

### Q37. What is memoization? Give a JavaScript example.
**Expected Answer:** Memoization is caching the results of expensive function calls and returning the cached result when the same inputs occur again.

```js
function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache[key]) return cache[key];
    cache[key] = fn(...args);
    return cache[key];
  };
}

const fib = memoize(function(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
});
```

---

### Q38. What is recursion? What are the risks?
**Expected Answer:** Recursion is a function calling itself to solve a smaller instance of the same problem. It needs a **base case** to stop.
**Risks:** Stack overflow (too many recursive calls), performance overhead (recomputation), memory consumption. Mitigate with tail call optimization (limited support), memoization, or iterative conversion.

---

### Q39. What is the `arguments` object? How does it differ from rest parameters?
**Expected Answer:** `arguments` is an array-like object available inside non-arrow functions containing all passed arguments. It has `.length` and index access but **no array methods** (`.map`, `.filter`, etc.). Rest parameters (`...args`) create a true array and are preferred in modern JS.

---

### Q40. What are default, rest, and spread parameters? (Combined question)
**Expected Answer:** See Q19, Q20, Q39 combined. Default = fallback values; Rest = gather remaining args into array; Spread = expand array/iterable into individual args.

### Q41. What are immediately invoked async IIFEs?
**Expected Answer:**
```js
(async () => {
  const data = await fetch('/api/data').then(res => res.json());
  console.log(data);
})();
```
Used to use `await` at the top level of a script (before top-level await was supported in modules).

---

### Q42. What is function overloading? Does JavaScript support it?
**Expected Answer:** JavaScript **does not** support native function overloading (multiple functions with same name but different signatures). The last definition wins. Workarounds:
- Check `arguments.length` or argument types inside a single function.
- Use rest parameters + conditional logic.
- Use different function names.

---

### Q43. What is a pure function? Why are they important?
**Expected Answer:** A pure function:
1. Always returns the same output for the same input (deterministic).
2. Has no side effects (does not modify external state, arguments, or global variables).
**Importance:** Easier to test, debug, reason about, and enables memoization. Core concept in functional programming.

---

### Q44. What are higher-order functions? Give examples.
**Expected Answer:** Functions that take a function as an argument, return a function, or both.
**Examples:** `Array.prototype.map`, `.filter`, `.reduce`, `.forEach`, `setTimeout`, `addEventListener`, `Promise.then`.
**Custom example:**
```js
function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  };
}
const double = multiplyBy(2);
double(5); // 10
```

---

### Q45. What is the difference between `.forEach()` and `.map()`?
**Expected Answer:**
- **`.forEach()`:** Executes a function for each element; returns `undefined`; used for side effects.
- **`.map()`:** Creates a new array with the results of calling a function on every element; returns a new array; used for transformation.
- `.map()` is chainable; `.forEach()` is not (returns undefined).


---

## SECTION 4: OBJECTS & PROTOTYPICAL INHERITANCE (Q46–Q60)

### Q46. How do you create objects in JavaScript? List all ways.
**Expected Answer:**
1. Object literal: `const obj = {};`
2. `new Object()`: `const obj = new Object();`
3. Constructor function: `function Person() {}; const p = new Person();`
4. ES6 Class: `class Person {}; const p = new Person();`
5. `Object.create(null)`: Object with no prototype.
6. `Object.assign({}, source)`: Copying properties.
7. `Object.fromEntries()`: From key-value pairs.

---

### Q47. What is the prototype chain?
**Expected Answer:** Every JavaScript object has an internal property `[[Prototype]]` (accessed via `__proto__` or `Object.getPrototypeOf()`). When you access a property on an object, JS first checks the object itself, then its prototype, then the prototype's prototype, and so on up to `Object.prototype`, then `null`. This is prototypal inheritance.

---

### Q48. What is the difference between `__proto__` and `prototype`?
**Expected Answer:**
- **`prototype`:** A property on **constructor functions** and classes. It defines what will be assigned to instances' `[[Prototype]]`.
- **`__proto__`:** An accessor property on **object instances** that exposes their internal `[[Prototype]]`.
- `obj.__proto__ === Constructor.prototype` (for instances created with `new Constructor()`).

---

### Q49. What is `Object.create()`? How is it different from `new`?
**Expected Answer:** `Object.create(proto)` creates a new object with the specified object as its prototype, without invoking a constructor. `new Constructor()` creates an instance, runs the constructor function, and sets up `this`. `Object.create` gives direct control over the prototype chain without constructor overhead.

---

### Q50. What is `Object.prototype`? Why is it important?
**Expected Answer:** `Object.prototype` is the root of the prototype chain. Almost all objects inherit from it. It provides methods like `toString()`, `valueOf()`, `hasOwnProperty()`, `isPrototypeOf()`, `propertyIsEnumerable()`. Modifying `Object.prototype` affects all objects (dangerous, generally avoided).

### Q51. What are `hasOwnProperty` and `propertyIsEnumerable`?
**Expected Answer:**
- `hasOwnProperty(prop)`: Returns `true` if the object has the property as its **own** property (not inherited).
- `propertyIsEnumerable(prop)`: Returns `true` if the property is own AND enumerable (shows up in `for...in` and `Object.keys()`).
- Use `hasOwnProperty` in `for...in` loops to avoid inherited properties.

---

### Q52. What is the difference between `for...in` and `for...of`?
**Expected Answer:**
- **`for...in`:** Iterates over **enumerable property names (keys)** of an object, including inherited ones. Use for objects.
- **`for...of`:** Iterates over **iterable values** (arrays, strings, maps, sets, arguments, NodeLists). Use for values.

---

### Q53. What are property descriptors? What types exist?
**Expected Answer:** Property descriptors describe the attributes of an object property:
- **Data descriptor:** `{ value, writable, enumerable, configurable }`
- **Accessor descriptor:** `{ get, set, enumerable, configurable }`
Access/modify via `Object.getOwnPropertyDescriptor(obj, prop)` and `Object.defineProperty(obj, prop, descriptor)`.

---

### Q54. What is `Object.defineProperty()`? Give an example.
**Expected Answer:** Defines or modifies a property on an object with specific descriptor attributes.
```js
const obj = {};
Object.defineProperty(obj, 'secret', {
  value: 42,
  writable: false,    // cannot be changed
  enumerable: false,  // hidden from Object.keys / for...in
  configurable: false // cannot be deleted or redefined
});
```

---

### Q55. What is the difference between `Object.freeze`, `Object.seal`, and `Object.preventExtensions`?
**Expected Answer:**
| Method | Can add props? | Can edit props? | Can delete props? | Can change prototype? |
|--------|---------------|-----------------|-------------------|----------------------|
| `preventExtensions` | ❌ | ✅ | ✅ | ❌ |
| `seal` | ❌ | ✅ | ❌ | ❌ |
| `freeze` | ❌ | ❌ | ❌ | ❌ |
- `freeze` is shallow only (nested objects remain mutable).

### Q56. What is `Object.assign()`? How does it differ from spread for object cloning?
**Expected Answer:** `Object.assign(target, ...sources)` copies own enumerable properties from sources to target and returns target. Spread `{...obj}` also creates a shallow copy. Both are shallow copies — nested objects are still referenced, not cloned. Use `JSON.parse(JSON.stringify(obj))` or `structuredClone()` for deep cloning.

---

### Q57. What is `structuredClone()`?
**Expected Answer:** A built-in function (modern browsers/Node 17+) for deep cloning values, supporting more types than JSON (Date, RegExp, Map, Set, ArrayBuffer, etc.) and circular references (to some extent).

---

### Q58. What are getters and setters? Show an example.
**Expected Answer:** Getters (`get`) and setters (`set`) define accessor properties that execute functions when a property is read or written.
```js
class User {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
  set fullName(name) {
    [this.firstName, this.lastName] = name.split(' ');
  }
}
```

---

### Q59. What is `this` inside an object method vs. an arrow function assigned to an object property?
**Expected Answer:**
- Regular method: `obj.method()` → `this` is `obj`.
- Arrow function property: `obj.method = () => {}` → `this` is lexically inherited (usually global/module scope), NOT `obj`. Arrow functions cannot have their `this` changed by `.call()`, `.apply()`, or `.bind()`.

---

### Q60. What is prototypal inheritance vs. class-based inheritance (ES6 classes)?
**Expected Answer:** JavaScript uses **prototypal inheritance** under the hood — objects inherit directly from other objects. ES6 `class` syntax is syntactic sugar over prototypes (still prototype-based, not truly class-based like Java/C#). `extends` sets up `[[Prototype]]` linkage between constructor functions. Classes provide cleaner syntax but the mechanism remains prototype delegation.


---

## SECTION 5: ASYNCHRONOUS JAVASCRIPT (Q61–Q75)

### Q61. What is the difference between synchronous and asynchronous code?
**Expected Answer:**
- **Synchronous:** Code executes line-by-line, blocking further execution until each operation completes.
- **Asynchronous:** Operations (network, timers, file I/O) are offloaded; code continues executing without waiting. Results are handled via callbacks, Promises, or async/await when ready. JavaScript is single-threaded but uses an event loop to handle async operations.

---

### Q62. What is the callback hell / pyramid of doom?
**Expected Answer:** Deeply nested callbacks where each async operation depends on the previous one, resulting in hard-to-read, hard-to-maintain code.
```js
getData(function(a) {
  getMoreData(a, function(b) {
    getEvenMore(b, function(c) {
      // ...
    });
  });
});
```
**Solution:** Promises, async/await, modularization.

---

### Q63. What are Promises? (See Q23) — Advanced: Promise chaining and error propagation.
**Expected Answer:** Promise chaining: `.then()` returns a new Promise, allowing sequential async operations. Errors propagate down the chain until a `.catch()` is encountered. If no `.catch()`, the rejection is unhandled (may crash Node or log warning in browser).

---

### Q64. What is `Promise.all`? What happens if one promise rejects?
**Expected Answer:** `Promise.all` takes an iterable of promises and returns a single Promise that resolves when **all** resolve, or rejects **immediately** when **any** rejects (fail-fast). It does not wait for others to settle.

---

### Q65. What is `Promise.allSettled`? When use it vs. `Promise.all`?
**Expected Answer:** `Promise.allSettled` waits for all promises to settle (fulfill or reject) and returns an array of status objects. Use when you need results from all independent async operations regardless of individual failures. `Promise.all` is fail-fast; `allSettled` is resilient.

### Q66. What is `Promise.race`? Give a real-world use case.
**Expected Answer:** `Promise.race` settles as soon as the first promise settles (fulfill or reject).
**Use case:** Implementing a timeout — race a network request against a timer promise; whichever settles first wins.

```js
const timeout = new Promise((_, reject) => 
  setTimeout(() => reject(new Error('Request timed out')), 5000)
);
Promise.race([fetch('/api/data'), timeout]);
```

---

### Q67. What is `Promise.any`? How does it differ from `Promise.race`?
**Expected Answer:** `Promise.any` resolves as soon as **any promise fulfills**. If all reject, it rejects with an `AggregateError`. `Promise.race` resolves/rejects on the **first settlement** (fulfill OR reject). `any` ignores rejections unless all fail.

---

### Q68. What is async/await error handling best practice?
**Expected Answer:** Use `try/catch` blocks around `await` expressions. Can catch multiple awaits in one try block. Always handle rejections to avoid unhandled promise rejections. Can combine with `.catch()` on the promise returned by the async function.

```js
async function fetchData() {
  try {
    const res = await fetch('/api');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Failed:', error);
    throw error;
  }
}
```

---

### Q69. Can you use `await` outside of an `async` function?
**Expected Answer:** No, not in regular scripts. `await` is only valid inside `async` functions. **Exception:** Top-level `await` is supported in ES modules (`<script type="module">` and Node.js ES modules).

---

### Q70. What is an async function's return value?
**Expected Answer:** An `async` function always returns a Promise. If you return a value, it wraps it in a resolved Promise. If you throw, it returns a rejected Promise.

### Q71. What is the difference between `async function` and a regular function returning a Promise?
**Expected Answer:** Behaviorally similar — both return Promises. `async` functions allow `await` syntax inside and automatically wrap return values/errors in Promises. Regular functions returning Promises require explicit `.then()`/`.catch()` chaining and manual Promise creation/returning.

---

### Q72. What are microtasks and macrotasks? How do they relate to Promises and setTimeout?
**Expected Answer:**
- **Macrotasks (Tasks):** `setTimeout`, `setInterval`, `setImmediate` (Node), I/O, UI rendering, `postMessage`. One macrotask is processed per event loop iteration.
- **Microtasks:** Promise callbacks (`.then`, `.catch`, `.finally`), `async/await` continuations, `MutationObserver`, `queueMicrotask`. All microtasks are processed after the current macrotask completes and before the next macrotask starts.
- **Order:** Macrotask → all Microtasks → Render → next Macrotask.

---

### Q73. What is `queueMicrotask()`?
**Expected Answer:** Queues a microtask to run after the current task completes and before the browser repaints / next macrotask. Similar to `Promise.resolve().then(fn)` but more explicit and slightly more performant.

---

### Q74. What is `setImmediate` (Node.js)? How does it differ from `setTimeout(fn, 0)`?
**Expected Answer:** `setImmediate` is Node-specific. It fires after I/O events in the check phase of the event loop. `setTimeout(fn, 0)` fires in the timer phase. Order depends on context (inside I/O callback, `setImmediate` usually runs before `setTimeout`; outside, it's environment-dependent).

---

### Q75. What is an unhandled promise rejection? How to handle it globally?
**Expected Answer:** A promise that rejects without a `.catch()` or `try/catch` is "unhandled." In Node, it may crash the process (`unhandledRejection` event). In browsers, it logs a warning.
**Global handlers:**
- Node: `process.on('unhandledRejection', handler)`
- Browser: `window.addEventListener('unhandledrejection', handler)`


---

## SECTION 6: THE EVENT LOOP & RUNTIME (Q76–Q85)

### Q76. What is the JavaScript Event Loop? Explain with a diagram description.
**Expected Answer:** The Event Loop is a mechanism that enables non-blocking I/O in a single-threaded environment. It continuously checks:
1. **Call Stack:** Currently executing code.
2. **Task Queue (Macrotask Queue):** Callbacks from `setTimeout`, I/O, events.
3. **Microtask Queue:** Promise callbacks.
4. **Web APIs / Node APIs:** Timers, fetch, DOM events.

**Flow:** Execute stack → if empty, process all microtasks → render → process one macrotask → repeat.

---

### Q77. Trace this code and predict the output:
```js
console.log('1: script start');

setTimeout(() => {
  console.log('2: setTimeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3: promise1');
}).then(() => {
  console.log('4: promise2');
});

console.log('5: script end');
```
**Expected Answer:**
```
1: script start
5: script end
3: promise1
4: promise2
2: setTimeout
```
**Reasoning:** Synchronous code runs first. Microtasks (promises) run before macrotasks (setTimeout).

---

### Q78. Trace this code:
```js
console.log('start');

setTimeout(() => console.log('timeout'), 0);

Promise.resolve().then(() => {
  console.log('promise 1');
  queueMicrotask(() => console.log('microtask 1'));
});

queueMicrotask(() => console.log('microtask 2'));

console.log('end');
```
**Expected Answer:**
```
start
end
promise 1
microtask 1
microtask 2
timeout
```
*(Note: microtask queue order — promise .then callbacks are microtasks; queueMicrotask adds to same queue. Order depends on queueing sequence.)*

---

### Q79. What is the call stack?
**Expected Answer:** The call stack is a LIFO (Last-In-First-Out) data structure that tracks function execution. Each function call pushes a stack frame; when a function returns, its frame is popped. Exceeding the stack limit causes "Maximum call stack size exceeded" (stack overflow), typically from infinite recursion.

---

### Q80. What is heap memory in JavaScript?
**Expected Answer:** The heap is where objects, functions, and closures are stored (unstructured memory). The stack holds primitive values and references to heap objects. Garbage collection runs on the heap to reclaim unreachable objects.

### Q81. What is garbage collection in JavaScript? How does it work?
**Expected Answer:** JS engines automatically reclaim memory occupied by objects no longer reachable from roots (global object, local variables, call stack). Modern engines use **mark-and-sweep**:
1. **Mark:** Traverse from roots and mark all reachable objects.
2. **Sweep:** Delete unmarked objects and free memory.
- **References:** An object is reachable if there's a reference chain from a root.
- **Circular references:** Modern GC handles them correctly (no longer a leak source if unreachable from roots).

---

### Q82. What are common memory leaks in JavaScript?
**Expected Answer:**
- **Accidental global variables:** Forgetting `var/let/const` creates global properties.
- **Forgotten timers/callbacks:** `setInterval` not cleared; event listeners not removed.
- **Closures holding references:** Closures capturing large objects that are no longer needed.
- **Detached DOM nodes:** Elements removed from DOM but still referenced in JS.
- **Console.log in production:** Holding references to large objects.

---

### Q83. What is `WeakRef` and `FinalizationRegistry`?
**Expected Answer:**
- **`WeakRef`:** Holds a weak reference to an object without preventing garbage collection. Use for caches.
- **`FinalizationRegistry`:** Registers a callback to be executed when an object is garbage collected. Use for cleanup (e.g., closing file handles), but **not** for critical logic (timing is non-deterministic).

---

### Q84. What is the difference between `null` and `undefined` from a garbage collection perspective?
**Expected Answer:** Assigning `null` to a variable explicitly drops its reference, making the referenced object eligible for GC (if no other references exist). `undefined` means the variable was never assigned — it never held a reference to begin with. Setting `obj = null` is a common pattern to help GC.

---

### Q85. What is `globalThis`?
**Expected Answer:** `globalThis` is a standardized way to access the global object across environments: `window` (browser), `global` (Node), `self` (web workers). Introduced in ES2020 to avoid environment-specific checks.


---

## SECTION 7: ARRAYS & ADVANCED ITERATION (Q86–Q95)

### Q86. What is the difference between `slice()` and `splice()`?
**Expected Answer:**
- **`slice(start, end)`:** Returns a shallow copy of a portion of an array. **Does not mutate** original. `end` is exclusive.
- **`splice(start, deleteCount, ...items)`:** Changes array contents by removing/adding elements. **Mutates** original. Returns removed elements array.

---

### Q87. What is the difference between `map`, `filter`, and `reduce`?
**Expected Answer:**
- **`map`:** Transforms each element; returns new array of same length.
- **`filter`:** Selects elements meeting condition; returns new array (≤ original length).
- **`reduce`:** Accumulates array into a single value; most powerful — can implement map/filter with reduce.
- All are non-mutating and return new values (except reduce returns accumulator).

---

### Q88. What is `reduce()`? Show an advanced use case (e.g., grouping objects, flattening).
**Expected Answer:** `reduce(callback, accumulator)` iterates and accumulates.
```js
// Group array of objects by a property
const users = [
  { name: 'Alice', role: 'admin' },
  { name: 'Bob', role: 'user' },
  { name: 'Carol', role: 'admin' }
];

const grouped = users.reduce((acc, user) => {
  (acc[user.role] = acc[user.role] || []).push(user);
  return acc;
}, {});

// Result: { admin: [...], user: [...] }
```

---

### Q89. What are `find`, `findIndex`, `some`, `every`, `includes`?
**Expected Answer:**
- **`find`:** Returns first element matching condition (or `undefined`).
- **`findIndex`:** Returns index of first match (or `-1`).
- **`some`:** Returns `true` if at least one element matches.
- **`every`:** Returns `true` if all elements match.
- **`includes`:** Returns `true` if array includes a value (uses `SameValueZero`).

---

### Q90. What is `flat()` and `flatMap()`?
**Expected Answer:**
- **`flat(depth)`:** Flattens nested arrays up to specified depth. Returns new array.
- **`flatMap(mapFn)`:** Maps each element then flattens by one depth level. Equivalent to `map().flat(1)` but more efficient.

### Q91. What is the difference between `Array.from()` and spread `[...iterable]`?
**Expected Answer:** Both convert iterables/array-likes to arrays. `Array.from()` accepts a map function as second argument: `Array.from(arrayLike, mapFn, thisArg)`. Spread is more concise but doesn't support mapping during conversion.

---

### Q92. What are typed arrays? (`Int8Array`, `Uint8Array`, `Float64Array`, etc.)
**Expected Answer:** Typed arrays are array-like objects for handling raw binary data in buffers (`ArrayBuffer`). They have fixed types and lengths, used in WebGL, audio/video processing, file I/O, and network protocols. Not regular arrays — lack many array methods.

---

### Q93. What is `Array.isArray()`? Why not `typeof [] === 'array'`?
**Expected Answer:** `typeof []` returns `"object"` (a JS quirk). `Array.isArray([])` reliably returns `true`. It works across realms (iframes, multiple contexts) where `instanceof` may fail.

---

### Q94. What is `arguments` vs. rest parameters in array context?
**Expected Answer:** `arguments` is array-like but lacks array methods. Use `Array.from(arguments)` or `[...arguments]` to convert. Rest parameters (`...args`) are true arrays and preferred.

---

### Q95. What is the difference between `forEach` and `for...of` for arrays?
**Expected Answer:** `forEach` cannot be broken/continued early (no `break`/`continue`). `for...of` supports `break`, `continue`, `return`. `for...of` is generally more flexible; `forEach` is more functional but limited.


---

## SECTION 8: DOM & BROWSER APIs (Q96–Q105)

### Q96. What is the DOM? How does JavaScript interact with it?
**Expected Answer:** The DOM (Document Object Model) is a tree-like representation of an HTML document. JS interacts with it via the `document` and `window` objects: selecting elements (`querySelector`, `getElementById`), modifying content (`textContent`, `innerHTML`), changing styles (`style`, `classList`), creating/removing elements (`createElement`, `removeChild`), and listening to events (`addEventListener`).

---

### Q97. What is event delegation? Why use it?
**Expected Answer:** Event delegation leverages event bubbling — attaching a single event listener to a parent element instead of many listeners on child elements. The parent catches events from children via `event.target`.
**Benefits:** Better performance (fewer listeners), works for dynamically added elements, cleaner code.

---

### Q98. What is event bubbling vs. event capturing?
**Expected Answer:**
- **Capturing:** Event travels from `window` down to the target element.
- **Target:** Event reaches the target element.
- **Bubbling:** Event travels from target back up to `window`.
`addEventListener(event, handler, useCapture)` — third parameter `true` = capturing, `false` (default) = bubbling.

---

### Q99. What is `event.preventDefault()` vs. `event.stopPropagation()`?
**Expected Answer:**
- **`preventDefault()`:** Prevents the browser's default action (e.g., form submission, link navigation).
- **`stopPropagation()`:** Stops the event from bubbling up (or capturing down) to other elements.

---

### Q100. What is `event.target` vs. `event.currentTarget`?
**Expected Answer:**
- **`event.target`:** The element that originally triggered the event (deepest element).
- **`event.currentTarget`:** The element to which the event listener is attached (the one handling the event).

### Q101. What is `requestAnimationFrame`? When use it vs. `setInterval`?
**Expected Answer:** `requestAnimationFrame(callback)` schedules a repaint-aligned callback, typically ~60fps. It pauses when tab is hidden (saves battery). Use for animations. `setInterval` runs at fixed intervals regardless of repaint state, causing jank and unnecessary work in background tabs.

---

### Q102. What are Web Workers? Why use them?
**Expected Answer:** Web Workers run JavaScript in background threads, separate from the main UI thread. They prevent UI freezing during CPU-intensive tasks (image processing, data parsing, complex calculations). They communicate via `postMessage` and `onmessage`. No DOM access.

---

### Q103. What is localStorage vs. sessionStorage vs. cookies?
**Expected Answer:**
| Feature | localStorage | sessionStorage | Cookies |
|---------|-------------|----------------|---------|
| Lifetime | Persistent (until cleared) | Tab session (cleared on close) | Expiry date set by server/JS |
| Size | ~5-10 MB | ~5 MB | ~4 KB |
| Sent to server? | No | No | Yes (every HTTP request) |
| Scope | Same origin | Same origin + tab | Same origin/domain |

---

### Q104. What is the Fetch API? How does it differ from XMLHttpRequest?
**Expected Answer:** `fetch()` is a modern, Promise-based API for making HTTP requests. XHR is older, callback-based, more verbose. Fetch returns a Response object; check `.ok` and call `.json()`/`.text()`. Fetch does not reject on HTTP error status (404/500) — only on network failure. XHR supports progress events and request aborting more natively.

---

### Q105. What is `AbortController`? How to use it with fetch?
**Expected Answer:** `AbortController` allows cancelling asynchronous operations. Create a controller, pass its `signal` to `fetch()`, call `controller.abort()` to cancel.
```js
const controller = new AbortController();
fetch('/api', { signal: controller.signal });
setTimeout(() => controller.abort(), 5000); // cancel after 5s
```


---

## SECTION 9: ERROR HANDLING & DEBUGGING (Q106–Q110)

### Q106. What are the error types in JavaScript?
**Expected Answer:**
- **`Error`:** Generic.
- **`SyntaxError`:** Invalid code syntax.
- **`ReferenceError`:** Accessing undeclared variable.
- **`TypeError`:** Operation on wrong type (e.g., calling non-function).
- **`RangeError`:** Value out of range (e.g., array length negative).
- **`EvalError`:** Related to `eval()` (rarely used).
- **`URIError`:** Invalid URI handling.

---

### Q107. How does `try/catch/finally` work?
**Expected Answer:**
- **`try`:** Code that might throw.
- **`catch`:** Executes if an error occurs in try; receives the error object.
- **`finally`:** Executes regardless of outcome (even after return). Used for cleanup.
- **`throw`:** Manually throw an error.

---

### Q108. What are uncaught exceptions? How to handle globally?
**Expected Answer:**
- **Browser:** `window.onerror` or `window.addEventListener('error', handler)`
- **Node.js:** `process.on('uncaughtException', handler)` (last resort — use with caution; process may be in unstable state)

---

### Q109. What is `console.error`, `console.warn`, `console.info`, `console.table`, `console.time`?
**Expected Answer:** Debugging utilities:
- `console.error`: Error messages (red in most consoles).
- `console.warn`: Warnings.
- `console.info`: Informational.
- `console.table`: Displays arrays/objects as a table.
- `console.time(label)` / `console.timeEnd(label)`: Measures execution time.

---

### Q110. What is the `debugger` statement?
**Expected Answer:** `debugger` acts as a breakpoint. If developer tools are open, execution pauses at that line, allowing inspection of variables, call stack, and stepping through code.


---

## SECTION 10: CODE PREDICTION — WHAT IS THE OUTPUT? (Q111–Q130)

*Instructions: Read each snippet carefully. Predict the exact output or explain the error.*

---

### Q111. Hoisting & var
```js
console.log(a);
var a = 10;
console.log(a);
```
**Output:** `undefined`, then `10`

---

### Q112. Hoisting & let
```js
console.log(b);
let b = 20;
```
**Output:** `ReferenceError: Cannot access 'b' before initialization`

---

### Q113. `this` in object method
```js
const obj = {
  name: 'John',
  greet: function() {
    console.log(this.name);
  }
};
obj.greet();
```
**Output:** `John`

---

### Q114. `this` in standalone function
```js
const name = 'Global';
function say() {
  console.log(this.name);
}
say();
```
**Output:** `'Global'` in non-strict mode (browser `window`); `undefined` in strict mode or modules.

---

### Q115. Arrow function `this`
```js
const obj = {
  name: 'Alice',
  greet: () => {
    console.log(this.name);
  }
};
obj.greet();
```
**Output:** `undefined` (arrow functions inherit `this` lexically — here it's module/global scope, not `obj`)

### Q116. `setTimeout` with `var` in loop
```js
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```
**Output:** `4, 4, 4` (all share the same `i` variable; loop finishes before timeouts run)

---

### Q117. `setTimeout` with `let` in loop
```js
for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log(j), 100);
}
```
**Output:** `1, 2, 3` (each iteration gets its own block-scoped `j`)

---

### Q118. Closure counter
```js
function makeCounter() {
  let count = 0;
  return function() {
    return ++count;
  };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1());
console.log(c1());
console.log(c2());
```
**Output:** `1`, `2`, `1` (each closure has independent `count`)

---

### Q119. `typeof` quirks
```js
console.log(typeof null);
console.log(typeof []); 
console.log(typeof NaN);
```
**Output:** `"object"`, `"object"`, `"number"`

---

### Q120. Equality coercion
```js
console.log([] == false);
console.log([] === false);
console.log({} == {});
console.log([] == []);
```
**Output:** `true`, `false`, `false`, `false` (objects compared by reference)

### Q121. Event loop microtask vs macrotask
```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');
```
**Output:** `A`, `D`, `C`, `B`

---

### Q122. Promise resolution order
```js
Promise.resolve().then(() => console.log('1'));
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => {
  console.log('3');
  Promise.resolve().then(() => console.log('4'));
});
console.log('5');
```
**Output:** `5`, `1`, `3`, `4`, `2`

---

### Q123. `async/await` vs `.then()`
```js
async function foo() {
  console.log('a');
  await Promise.resolve();
  console.log('b');
}
foo();
console.log('c');
```
**Output:** `a`, `c`, `b`

---

### Q124. Destructuring with defaults
```js
const { a = 10, b = 20 } = { a: 5 };
console.log(a, b);
```
**Output:** `5`, `20`

---

### Q125. Rest/Spread
```js
const arr = [1, 2, 3];
const [first, ...rest] = arr;
console.log(first, rest);
```
**Output:** `1`, `[2, 3]`

### Q126. `this` with `setTimeout`
```js
const user = {
  name: 'Bob',
  sayHi: function() {
    setTimeout(function() {
      console.log(this.name);
    }, 100);
  }
};
user.sayHi();
```
**Output:** `undefined` (or `window.name` if defined — in browser strict mode, `undefined`). Inner function loses `this` context.

---

### Q127. Fix Q126 using arrow function
```js
const user = {
  name: 'Bob',
  sayHi: function() {
    setTimeout(() => {
      console.log(this.name);
    }, 100);
  }
};
user.sayHi();
```
**Output:** `Bob`

---

### Q128. `Number()` vs `parseInt()`
```js
console.log(Number("123abc"));
console.log(parseInt("123abc"));
console.log(Number("  45  "));
console.log(parseInt("  45  "));
```
**Output:** `NaN`, `123`, `45`, `45`

---

### Q129. `isNaN` vs `Number.isNaN`
```js
console.log(isNaN("hello"));
console.log(Number.isNaN("hello"));
console.log(Number.isNaN(NaN));
```
**Output:** `true`, `false`, `true`

---

### Q130. `Object.freeze` shallow
```js
const user = Object.freeze({ name: 'Sam', details: { age: 25 } });
user.name = 'Tom';
user.details.age = 30;
console.log(user.name, user.details.age);
```
**Output:** `Sam`, `30` (freeze is shallow — nested object still mutable)


---

## SECTION 11: CODING CHALLENGES — WRITE CODE (Q131–Q150)

*Write clean, production-ready code. Include edge case handling.*

---

### Q131. Debounce Function
Write a `debounce(fn, delay)` that delays invoking `fn` until after `delay` milliseconds have elapsed since the last call. Cancel previous timer on each call.
**Use case:** Search input, resize handler.

### Q132. Throttle Function
Write a `throttle(fn, limit)` that ensures `fn` is called at most once every `limit` milliseconds.
**Use case:** Scroll events, click spamming protection.

### Q133. Deep Clone
Write a `deepClone(obj)` that clones objects, arrays, Dates, RegExps, Maps, Sets, and handles circular references.
**Do not use `JSON.parse(JSON.stringify())`.**

### Q134. Flatten Nested Array
Write `flattenArray(arr, depth = 1)` that flattens nested arrays up to given depth. Do not use `Array.prototype.flat`.

### Q135. Unique Values
Write `getUnique(arr)` that returns unique values from an array containing primitives and objects (compare objects by reference).

### Q136. Group By
Write `groupBy(arr, key)` that groups an array of objects by a given key property. Return an object.

### Q137. Promise Retry
Write `retry(fn, maxAttempts, delay)` that retries a promise-returning function up to `maxAttempts` times with `delay` between attempts. Reject with last error if all fail.

### Q138. Promise Pool (Concurrency Limiter)
Write `promisePool(tasks, concurrency)` that runs promise-returning functions with a maximum concurrency limit. Return results in original order.

### Q139. Curried Sum
Write a curried `add` that supports any number of calls: `add(1)(2)(3)()` → `6`. The final call with no arguments returns the sum.

### Q140. Event Emitter
Write a simple `EventEmitter` class with `.on(event, listener)`, `.off(event, listener)`, `.emit(event, ...args)`, and `.once(event, listener)`.

### Q141. Deep Equal
Write `isDeepEqual(a, b)` that deeply compares two values (objects, arrays, dates, regexps, primitives).

### Q142. Object Path Access
Write `get(obj, path, defaultValue)` that safely accesses nested object properties using a dot-separated path string. Example: `get(user, 'address.city', 'Unknown')`.

### Q143. Object Path Set
Write `set(obj, path, value)` that sets a nested value using dot notation, creating intermediate objects as needed.

### Q144. Memoize with Expiration
Write `memoize(fn, ttl)` that caches results but expires entries after `ttl` milliseconds.

### Q145. Promise.allSettled Polyfill
Write a polyfill for `Promise.allSettled` that works in older environments.

### Q146. Sleep Function
Write `sleep(ms)` that returns a Promise resolving after `ms`. Use it in an async function to demonstrate sequential delays.

### Q147. Async Queue
Write an async task queue that processes tasks one at a time, preserving order.

### Q148. Deep Freeze
Write `deepFreeze(obj)` that recursively freezes an object and all nested objects.

### Q149. Remove Falsy Values
Write `compact(arr)` that removes all falsy values (`false`, `0`, `""`, `null`, `undefined`, `NaN`) from an array.

### Q150. Chunk Array
Write `chunk(arr, size)` that splits an array into chunks of given size.


---

## SECTION 12: SCENARIO-BASED / PRACTICAL QUESTIONS (Q151–Q165)

### Q151. You are building an automation test framework using Playwright. You need a `BasePage` class with common methods (`click`, `type`, `navigate`, `waitForElement`). LoginPage and DashboardPage should extend BasePage. Show the class hierarchy and explain why inheritance is appropriate here.

### Q152. A search input fires an API call on every keystroke. The API is slow and you're hitting rate limits. How do you optimize this using JavaScript? (Answer: debounce)

### Q153. You have an array of 10,000 objects. You need to filter, transform, and then sum a property. Write an efficient pipeline using `filter`, `map`, `reduce`. Discuss performance vs. a single `reduce` pass.

### Q154. A Promise in your application never settles (neither resolves nor rejects), causing the app to hang. How do you add a timeout to any promise?

### Q155. You're reviewing a teammate's code. They use `var` everywhere, `==` for comparisons, and modify `Object.prototype`. List three issues and explain the risks.

### Q156. A closure is capturing a large DOM element in an event handler. After the element is removed from DOM, memory is not freed. Why? How do you fix it?

### Q157. You need to support both browsers and Node.js. How do you write environment-agnostic code that accesses the global object? (Answer: `globalThis`)

### Q158. A third-party library mutates objects you pass to it, causing bugs elsewhere. How do you protect your data? (Answer: `Object.freeze`, `structuredClone`, or defensive copying)

### Q159. You have multiple independent API calls. You need all results, but if one fails, you still want the others. Which Promise method do you use and why? (Answer: `Promise.allSettled`)

### Q160. You're implementing a "load more" button that fetches paginated data. The user clicks rapidly, triggering multiple overlapping requests. How do you prevent race conditions? (Answer: track last request ID, abort controller, or disable button)

### Q161. Write a function that checks if a string is a valid palindrome, ignoring non-alphanumeric characters and case. Discuss time/space complexity.

### Q162. Implement a simple LRU (Least Recently Used) cache with `get(key)` and `put(key, value)` using `Map` (which preserves insertion order). Discuss complexity.

### Q163. You're building a form validation library. How do you use higher-order functions to create reusable validation rules (`required`, `minLength`, `email`, `pattern`) that can be combined?

### Q164. A legacy codebase uses callbacks extensively. You want to modernize it with `async/await`. How do you wrap a callback-based function (e.g., `fs.readFile` or `setTimeout`) into a Promise-based function? Show `util.promisify` (Node) and a manual wrapper.

### Q165. You need to implement a feature flag system. Features are stored in a nested config object. Write a function `isFeatureEnabled(config, featurePath)` that safely checks nested paths without throwing if intermediate properties are missing.


---

## SECTION 13: ANSWER KEY & MODEL ANSWERS

*(Interviewer reference — provide detailed answers during evaluation)*

### Q131. Debounce
```js
function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

### Q132. Throttle
```js
function throttle(fn, limit) {
  let lastCall = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}
```

### Q133. Deep Clone
```js
function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (map.has(obj)) return map.get(obj);

  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);
  if (obj instanceof Map) {
    const copy = new Map();
    map.set(obj, copy);
    obj.forEach((v, k) => copy.set(k, deepClone(v, map)));
    return copy;
  }
  if (obj instanceof Set) {
    const copy = new Set();
    map.set(obj, copy);
    obj.forEach(v => copy.add(deepClone(v, map)));
    return copy;
  }

  const copy = Array.isArray(obj) ? [] : {};
  map.set(obj, copy);
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      copy[key] = deepClone(obj[key], map);
    }
  }
  return copy;
}
```

### Q134. Flatten
```js
function flattenArray(arr, depth = 1) {
  if (depth <= 0) return arr.slice();
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}
```

### Q135. Unique
```js
function getUnique(arr) {
  return [...new Set(arr)];
}
```

### Q136. Group By
```js
function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const group = item[key];
    (acc[group] = acc[group] || []).push(item);
    return acc;
  }, {});
}
```

### Q137. Retry
```js
async function retry(fn, maxAttempts, delay = 1000) {
  let lastError;
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (i < maxAttempts - 1) await sleep(delay);
    }
  }
  throw lastError;
}
```

### Q138. Promise Pool
```js
async function promisePool(tasks, concurrency) {
  const results = new Array(tasks.length);
  let i = 0;
  async function worker() {
    while (i < tasks.length) {
      const index = i++;
      results[index] = await tasks[index]();
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}
```

### Q139. Curried Sum
```js
function add(a) {
  if (a === undefined) return 0;
  return function(b) {
    if (b === undefined) return a;
    return add(a + b);
  };
}
```

### Q140. EventEmitter
```js
class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  on(event, listener) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(listener);
  }
  off(event, listener) {
    if (!this.events.has(event)) return;
    this.events.set(event, this.events.get(event).filter(l => l !== listener));
  }
  emit(event, ...args) {
    if (!this.events.has(event)) return;
    this.events.get(event).forEach(l => l(...args));
  }
  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }
}
```

### Q141. Deep Equal
```js
function isDeepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key) || !isDeepEqual(a[key], b[key])) return false;
  }
  return true;
}
```

### Q142. Get Path
```js
function get(obj, path, defaultValue) {
  const keys = path.split('.');
  let current = obj;
  for (const key of keys) {
    if (current === null || current === undefined || !(key in current)) {
      return defaultValue;
    }
    current = current[key];
  }
  return current;
}
```

### Q143. Set Path
```js
function set(obj, path, value) {
  const keys = path.split('.');
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (current[keys[i]] === undefined) current[keys[i]] = {};
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;
  return obj;
}
```

### Q144. Memoize with TTL
```js
function memoize(fn, ttl) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    const now = Date.now();
    if (cache.has(key) && cache.get(key).expiry > now) {
      return cache.get(key).value;
    }
    const result = fn.apply(this, args);
    cache.set(key, { value: result, expiry: now + ttl });
    return result;
  };
}
```

### Q145. allSettled Polyfill
```js
if (!Promise.allSettled) {
  Promise.allSettled = function(promises) {
    return Promise.all(promises.map(p => 
      Promise.resolve(p).then(
        val => ({ status: 'fulfilled', value: val }),
        err => ({ status: 'rejected', reason: err })
      )
    ));
  };
}
```

### Q146. Sleep
```js
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function demo() {
  console.log('start');
  await sleep(1000);
  console.log('after 1 second');
}
```

### Q147. Async Queue
```js
class AsyncQueue {
  constructor() {
    this.queue = [];
    this.running = false;
  }
  enqueue(task) {
    return new Promise((resolve, reject) => {
      this.queue.push({ task, resolve, reject });
      this.process();
    });
  }
  async process() {
    if (this.running || this.queue.length === 0) return;
    this.running = true;
    const { task, resolve, reject } = this.queue.shift();
    try {
      const result = await task();
      resolve(result);
    } catch (err) {
      reject(err);
    } finally {
      this.running = false;
      this.process();
    }
  }
}
```

### Q148. Deep Freeze
```js
function deepFreeze(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  Object.freeze(obj);
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      deepFreeze(obj[key]);
    }
  }
  return obj;
}
```

### Q149. Compact
```js
function compact(arr) {
  return arr.filter(Boolean);
}
```

### Q150. Chunk
```js
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
```


---

## SECTION 14: EVALUATION RUBRIC

| Score | Level | Description |
|-------|-------|-------------|
| 0–39% | Beginner | Knows basics (variables, data types, simple functions). Struggles with closures, async, prototypes. |
| 40–59% | Intermediate | Comfortable with ES6+, DOM, basic async, array methods. Can solve simple coding challenges. |
| 60–79% | Advanced | Understands closures, event loop, prototypes, Promises, async/await. Can write debounce/throttle, deep clone, event emitter. |
| 80–100% | Expert | Masters event loop internals, memory management, design patterns, concurrency limiting, production-grade code. |

**Recommended Interview Structure (45–60 minutes):**
1. **5 min:** Introduction & candidate background
2. **15 min:** Theory questions (Sections 1–6, pick 5–7)
3. **15 min:** Code prediction (Section 10, pick 3–4 snippets)
4. **20 min:** Live coding (Section 11, pick 1–2 challenges)
5. **5 min:** Candidate questions & wrap-up

**Red Flags:**
- Cannot explain `this` binding
- Doesn't know difference between `==` and `===`
- Confuses `null` and `undefined`
- No understanding of asynchronous behavior / event loop
- Uses `var` exclusively without reason
- Cannot write a basic closure or Promise chain

**Green Flags:**
- Uses `const`/`let` by default, `===` strictly
- Explains event loop (microtask vs macrotask)
- Writes clean, modular, edge-case-aware code
- Mentions memory leaks and garbage collection
- Asks clarifying questions before coding

---

## HOW TO USE THIS DOCUMENT

1. **Interviewers:** Select questions based on the role level. Use code prediction for quick screening; use live coding for depth.
2. **Students:** Study section by section. Try to answer without looking at the key. Run the code snippets in Node.js or browser console to verify outputs.
3. **Practice:** For each coding challenge, write the solution, then write 3 test cases including edge cases.

---

**End of Interview Question Bank**  
*Source & Code — JavaScript Batch*

