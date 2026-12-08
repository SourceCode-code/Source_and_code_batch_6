/*
as automation testor, we use oop concepts while designing and devlopling automation framework

*/


/*
INHERITANCE IN JS 

Inheritance allows one class to acquire the properties and methods of another class


a child class can reuse the the functinality of a parent class without writing the same code again 
*/

/**
 * why is it used as automation  testor 
 * //1 code reuseablity --> we can resuse the already excsiting code 
 * //2 mainatainbility --> changes in common method or funcationality can benifts the child class 
 * //3 less code duplicate 
 * //4 creation hierarchaicl realtionships 
 */

// basic example 


class Animmal{
    constructor(name){
        this.name=name
    }

    stand(){
        console.log(`${this.name} is standing`)
    }
}

let cow = new Animmal("Cow")

console.log(cow) //Animmal { name: 'Cow' }
cow.stand() //Cow is standing

//Animal is parent class 

// now child class 

class Dog extends Animmal{
constructor(name,breed){
    super(name)
    this.breed=breed
}

eat(){
    console.log(`${this.name} is eatimg food `)
}

}


let tom = new Dog("tom","lab")
console.log(tom) //Dog { name: 'tom', breed: 'lab' }
tom.eat() //tom is eatimg food 

tom.stand() //tom is standing


/*
ANIMAL IS PARENT CLASS
DOG IS CHILD CLASS 
EXTENDS IS USED TO INHERIT ANIMAL CLASS 
EAT() METHOD IN DOG CLASS
STAND( ) METHOD IN ANIMMAL WHICH IN INHERTED BY DOd
SUPER() call the parent class consturctor 

*/


// SUPER KEYWORD IS USED TO ACCESS THE PARENT CLASS FUNCTIONAILTY 

// WHERE TO USE SUPER 
//1 USE SUPER TO ACCESS PARNET PROPERTY  -- calls the parent construcctor 
// 2 SUPER CAN BE USED TO ACCESS PARENT METHOD INCHILD METHOD  --> class the parent class method


class parnet {
    show(){
        console.log("i am a parent")
    }
}


class child extends parnet{

    showDetails(){
        super.show()
        console.log("i am child ")
    }
}


let obj = new child()

obj.showDetails()

// METHOD OVERRIDING -> WHEN A CHILD CLASS PROVIDES ITS OWN IMPLEMATION OF A METHOD THAT IS ALREADY IN PARENT CALSS 
// IT IS CALLED METHOD OVERRIDING 


// CHILD CLASS CHNAGES OR REPLCES THE BHEVIOR OF PARENT CLASS 


// METHOD NAME IS SAME , BUT BEHVAIOUR IS DIFFERENT 



// EXAMPLES 


class parent_1{
    show(){
        console.log(" i am the creator")
    }
}


class child_1 extends parent_1{
    show(){
        // super.show()
        console.log(" i am the consumer")
    }
}

let chil_d = new child_1()

chil_d.show() // i am the consumer
// chil_d.show_1()



// method overloading ? --> same name different method but different parameter 

/*

add(a,b) //ab 
add(a,b,c) // a+b*c
add(a,b,c,d) //a*b*c*d

*/

// but js doesnot supprt this method overloading 


// where to use in automation 

// you have frame work for application 


// 1 login 
//2 homepage
//3 dashboard page

// parent- base class --> this will ahve common method used in all three and then create child class so
// this will inherit this method automatically 



//