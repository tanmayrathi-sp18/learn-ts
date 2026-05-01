/**
 * MODULE 6: INHERITANCE & POLYMORPHISM
 * 
 * Just like Python, classes can "inherit" features from other classes.
 */

// 1. Base Class (The Parent)
class BaseVehicle {
    constructor(public make: string, public model: string) {}

    public startEngine(): void {
        console.log(`Starting ${this.make} ${this.model}... VROOOOM!`);
    }
}

// 2. Child Class (Inherits from BaseVehicle)
class ElectricCar extends BaseVehicle {
    public batteryLevel: number = 100;

    constructor(make: string, model: string, public range: number) {
        // 'super' calls the parent class's constructor
        super(make, model);
    }

    // 3. Overriding a Method
    // We can redefine how an electric car starts (it's silent!)
    public startEngine(): void {
        console.log(`Quietly powering up ${this.make} ${this.model}... (Hummm)`);
    }

    public showBattery(): void {
        console.log(`Battery: ${this.batteryLevel}% | Range: ${this.range} miles`);
    }
}

// 4. Testing it out
const gasTruck = new BaseVehicle("Ford", "F-150");
gasTruck.startEngine();

const myTesla = new ElectricCar("Tesla", "Model S", 400);
myTesla.startEngine(); // Uses the quiet version
myTesla.showBattery();

/**
 * EXERCISE 6:
 * 1. Create a child class called 'Truck' that inherits from 'BaseVehicle'.
 * 2. Give 'Truck' a property 'payloadCapacity' (number).
 * 3. Override 'startEngine' to say "Starting heavy duty engine... RUMBLE!".
 * 
 * TO RUN: npx ts-node module6_inheritance.ts
 */
