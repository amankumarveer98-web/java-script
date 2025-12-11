class vehicle {
    plateNumber;
    #chassisNumber;

    constructor(plateNumber, chassisNumber) {

        this.plateNumber = plateNumber;
        this.#chassisNumber = chassisNumber;
    }

    drive() {
        console.log(" All vehicle can drive !");
    }
    getChassisNumber(){
        return this.#chassisNumber;
    }
}

class twowheeler extends vehicle {

}

class fourwheeler extends vehicle {

    noOfAirbags;
    noOfPeople;

    constructor(Airbags, plateNumber, chassisNumber) {
        super(plateNumber, chassisNumber);   // this is calling constructor of the vehicle class.
        this.noOfAirbags = Airbags;
        this.noOfPeople = 4;

    }

    wearbelt() {
        console.log("Wear seat belt !");
    }
}

const creta = new fourwheeler(4, 1234, "ABCD5678");
console.log("own properties : " + creta.noOfAirbags + ":" + creta.noOfPeople);
console.log("parent proprties : " + creta.plateNumber);

creta.drive();
creta.wearbelt();
console.log("chassis number is : " + creta.getChassisNumber());

// class ElectricCar extends fourwheeler {

//     chargingCapacity;
//     constructor(chargeCapacity){

//         this.chargingCapacity = chargeCapacity;
// }
// }
