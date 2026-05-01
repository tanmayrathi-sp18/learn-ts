/**
 * MODULE 7: ENUMS & UNION TYPES
 * 
 * These features help you restrict variables to a specific set of allowed values.
 */

// 1. Enums
// A way to give friendly names to a set of numeric or string values.
enum VehicleStatus {
    Available,   // 0
    InService,   // 1
    Maintenance, // 2
    Retired      // 3
}

let currentStatus: VehicleStatus = VehicleStatus.Available;

// 2. Union Types
// Use the pipe symbol '|' to allow multiple specific types.
// This is VERY common in scripting for "State" or "Results".
type FuelType = "Gasoline" | "Diesel" | "Electric" | "Hydrogen";

let myFuel: FuelType = "Electric";
// myFuel = "Water"; // ERROR: "Water" is not one of the allowed fuel types!

// 3. Complex Unions
// A variable that can be a string OR a number.
let id: string | number = "ID-123";
id = 456; // Also valid!

function updateVehicle(status: VehicleStatus, fuel: FuelType) {
    console.log(`Setting vehicle to ${VehicleStatus[status]} with ${fuel} fuel.`);
}

updateVehicle(VehicleStatus.Maintenance, "Diesel");

/**
 * EXERCISE 7:
 * 1. Create an enum 'LogPriority' with 'Low', 'Medium', 'High'.
 * 2. Create a Type Alias 'Region' that can only be "US", "EU", or "ASIA".
 * 3. Write a function that takes 'Region' and prints a custom message for each.
 * 
 * TO RUN: npx ts-node module7_enums_unions.ts
 */
