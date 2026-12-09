//ABSTRACTION IN JS 
/*
Abstrctaion is on oop concept in js hids the unnecessary implemnetataion detials and ecpose only 
essential feature to the user

// simply 

The user knows what an application does but does need to know HOW It works internally 


// IMAGINE YOU ARE DRIVING A CAR 

// get in the car 
// press start button 
// putr drive mode 
// press the accelator 
// start driving 


// but do we need know following 

// how does locking mechainsm
//how does the engine start 
// how does fuel injition 


 we only interact with the essentail control provided by the car 

This is called abstraction.






// why do we use 

1 reduce the complexity  for user
2 easy to understand/ use
3 mainatability 
4 security and controlled access 


// DOES JS SUPPORT ABSTARCTION

in js we do not have dediacvted abstract keyword like java C#

however we can achive thorugh using 
// 1 private feild 
// 2 closure 
// module 
// public methods that expose controlled functionaltiy



ABSTARCTION USING PRIVATE METHODS 


PRIVATE METHODS  -- a method which accessable only inside in class 
it is defined using #
 */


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

const account = BANKACCOUNT()

account.checkbalance() //5000
account.deposit(5000)//10000
account.checkbalance()//10000
account.withdraw(10000)
account.checkbalance()//0
account.withdraw(10000)

account.checkbalance()



// abstraction thorugh modeluce 


