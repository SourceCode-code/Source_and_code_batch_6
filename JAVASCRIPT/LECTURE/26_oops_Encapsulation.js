/*

ENCAPSULATION -> ENCAPSULATION is a concept in which data(properties) and methods(function)are bundled together 
inside a class, while the direct access to important data is controlled or resctired 


it is means to protect an object's data and allowing access or modifiaction through controlled methods

encapsulation = data +methods = controlled access 

1 controlled Access 
2 data protection 
3 data intergiorty 
4 maniablity 
5 better security


// LETS UNDER REAL LIFE EXAMPLE 

if you login in your upi app 
 can directly change your form 10000 to 1 lac ?
 NO!

 we as user are authorised 
 deposit 
 check balance 
 withdraw


 //HOW TO GET ENCAPSULATION JS 
  
 1 PRIVATE FIELDS AND PRIVATE METHODS 
 2 GETTER AND SETTERS 
 3 CLOSURES





 1 PRIVATE FIELDS AND PRIVATE METHODS 

 IN JS # IS USED TO DELECARE A PRIVATE FIELD AND A PRIVATE METHODS
*/

class Person {
    #age

    constructor(name,age){
        this.name = name 
        this.#age = age 
    }


    getDetails(){
        console.log(`${this.name} is ${this.#age}`)
    }

    #isAdult(){
    return this.#age>=18
    }

    canVote(){
        return this.#isAdult()
        ?"he can vote"
        :"he cannot vote"
    }

}

let user = new Person("jhon",28)

console.log(user)
console.log(user.canVote())



// example 2 user login system 


/*
username --> can be accessible public 
password -->but password are protected 


*/


class User{
    #password

    constructor(username,password){
        this.username = username
        this.#password=password
    }


    validatelogin(inputpassword){
        return inputpassword == this.#password?"login is success":"failed login enter correct data "
    }
}


let user1 = new User("jhon_doe" ,"12345")

console.log(user1)

console.log(user1.validatelogin("12345"))

console.log(user1.validatelogin("1235"))



// 2 GETTER AND SETTER METHODS 

// example bank account 


class BANKACCOUNT{
    #balance

    constructor(balance){
        this.#balance=balance
    }

get balance(){
    return this.#balance
}


set balance(amount){
    if(amount>=0){
        this.#balance=amount
    }
    else{
        console.log("invaild balance")
    }
}

}


let account = new BANKACCOUNT(5000)


console.log(account.balance)

account.balance=2000


console.log(account.balance)

account.balance= -500

console.log(account.balance)



console.log(account.balance)



// # balance private proetryu 

// get balnce -> allows us to read the balance 
// set balance -> balance used set the balance 
// the setter validte the amount before upadteing 
// negavtie reject 




// where is automation framework where is used 





