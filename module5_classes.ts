/**
 * MODULE 5: CLASSES & OBJECTS (OOP)
 * 
 * TypeScript Classes are very powerful and more structured than Python classes.
 * They introduce "Access Modifiers" (public, private, protected).
 */

class VehicleFleet {
    // 1. Properties (must be declared at the top)
    public fleetName: string; // Anyone can see/change this
    private vehicleCount: number = 0; // Only visible INSIDE this class
    protected region: string; // Visible to this class and its "children"

    // 2. Constructor (The __init__ of TypeScript)
    constructor(name: string, initialRegion: string) {
        this.fleetName = name;
        this.region = initialRegion;
    }

    // 3. Methods
    public addVehicle(): void {
        this.vehicleCount++;
        console.log(`Added a vehicle to ${this.fleetName}. Total: ${this.vehicleCount}`);
    }

    public getStatus(): string {
        return `Fleet: ${this.fleetName} | Region: ${this.region} | Count: ${this.vehicleCount}`;
    }
}

// 4. Using the Class
const myFleet = new VehicleFleet("Blue Star Logistics", "Western US");
myFleet.addVehicle();
myFleet.addVehicle();

console.log(myFleet.getStatus());

// console.log(myFleet.vehicleCount); // ERROR: 'vehicleCount' is private!
myFleet.fleetName = "Red Star Logistics"; // OK: 'fleetName' is public

/**
 * EXERCISE 5:
 * 1. Add a 'private' property called 'managerName' to the 'VehicleFleet' class.
 * 2. Add a method 'setManager(name: string)' to update it.
 * 3. Add a method 'getManager()' to return it.
 * 
 * TO RUN: npx ts-node module5_classes.ts
 */
