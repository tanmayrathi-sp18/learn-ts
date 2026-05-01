/**
 * MODULE 3: INTERFACES (TYPED DICTIONARIES)
 * 
 * In Python, you use Dictionaries `{}`. 
 * In TypeScript, we use Interfaces to define exactly what keys and value types a "dictionary" must have.
 */

// 1. Basic Interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    color?: string; // The '?' means this is OPTIONAL (can be undefined)
    readonly id: number; // 'readonly' means you cannot change it after creation
}

// 2. Using the Interface
const myCar: Vehicle = {
    id: 1,
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    color: "Midnight Silver"
};

// myCar.id = 2; // ERROR: Cannot assign to 'id' because it is read-only.

// 3. Nested Interfaces
interface Fleet {
    name: string;
    cars: Vehicle[]; // An array of objects that follow the 'Vehicle' interface
}

const myFleet: Fleet = {
    name: "Urban Fleet",
    cars: [
        myCar,
        { id: 2, make: "Ford", model: "F-150", year: 2022 } // color is optional, so this is valid
    ]
};

console.log(`Fleet: ${myFleet.name}`);
console.log(`Total Vehicles: ${myFleet.cars.length}`);

/**
 * EXERCISE 3:
 * 1. Define an interface 'Driver' with 'name' (string) and 'licenseNumber' (number).
 * 2. Add an optional 'isAvailable' (boolean) property to the 'Driver' interface.
 * 3. Create a constant 'mainDriver' that uses your 'Driver' interface.
 * 
 * TO RUN: npx ts-node module3_interfaces.ts
 */
