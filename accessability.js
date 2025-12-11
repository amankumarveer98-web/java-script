class user{

    name;  // publicly accessible
    constructor(name) {
        this.name = name;
    } 

    greet(){
        console.log(`hello, ${this.name}`);
    }
}

console.log("By defalt public implemention.");
const u1 = new user("veer");
u1.greet();
console.log(u1.name);

console.log(" ==============================");

class BankAccount{
    #balance;  // private declaration
    #pin;      // privet 

    constructor(pin, Balance) {

        this.#pin = pin;
        this.#balance = Balance;
    }
    #getBalance(){   //public
        console.log("inside the privet method #getBalance");
        return this.#balance;
    }
    sendBalance(pin){
        if(pin === this.#pin){
            return this.#getBalance();
        return {
            stetus: 404,
            message: "Invalid Pin" 
        }
    
        }

    }
}

console.log(" privet data member : #");
const acc = new BankAccount(1234, 1000);           // pin = 1234 , balance = 1000

let bal = acc.sendBalance(1234);
console.log(bal);