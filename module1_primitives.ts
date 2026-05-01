/**
 * MODULE 1: VARIABLES & PRIMITIVES
 * 
 * In Python, you just write `name = "Alice"`. 
 * In TypeScript, we can be explicit about the type of data a variable holds.
 */

// 1. let vs const
// Use 'let' for variables that will change.
// Use 'const' for variables that should stay the same (like 'final' in some languages).

let vehicleCount: number = 5;
const fleetName: string = "Global Logistics";

// 2. Core Primitives
let isActive: boolean = true;
let manager: string = "Sarah";
let fuelLevel: number = 75.5; // Both integers and floats are 'number'
let emptyValue: null = null;
let notDefined: undefined = undefined;

// 3. Type Inference
// TypeScript is smart. If you don't provide a type, it guesses based on the value.
let autoTyped = "I am a string"; // TS knows this is a string
// autoTyped = 10; // UNCOMMENT THIS TO SEE AN ERROR: TS won't let you change the type!

console.log(`Fleet: ${fleetName}`);
console.log(`Vehicles: ${vehicleCount}`);
console.log(`Status: ${isActive ? "Active" : "Inactive"}`);

/**
 * EXERCISE 1:
 * 1. Create a variable for 'maxSpeed' (number).
 * 2. Create a variable for 'isElectric' (boolean).
 * 3. Try to assign a string to 'maxSpeed' and see what happens when you run it.
 * 
 * TO RUN THIS FILE:
 * Run this command in your terminal: npx ts-node module1_primitives.ts
 */
