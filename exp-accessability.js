// =============================  EXAMPLE  ============================= 

class Employee {
    constructor(salery) {
        this._salery = salery;
    }
}

class Manager extends Employee {

    showSalery(pin) {

        if (pin === 1234) {
            return this._salery;
        }
    }
}

const rahul = new Manager(50000);  
console.log(rahul.showSalery(1234)); 

// bellow code is note recommended.
console.log(rahul._salery);  //     js does ont support protected as concept.