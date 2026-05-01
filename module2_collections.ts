/**
 * MODULE 2: COLLECTIONS (ARRAYS & TUPLES)
 * 
 * In Python, you have Lists `[]`. 
 * In TypeScript, we can ensure every item in a list is of the same type.
 */

// 1. Arrays
// The most common way to define an array of strings:
let vehicles: string[] = ["Car", "Truck", "Bike"];

// Another way using Generics (we'll learn more about <T> later):
let mileage: Array<number> = [1000, 5000, 12000];

// Adding to an array:
vehicles.push("Bus"); 
// vehicles.push(42); // ERROR: Cannot push a number into a string array!

// 2. Tuples
// A Tuple is an array with a fixed number of elements and fixed types at specific positions.
// Think of it like a fixed-size record.
let locationInfo: [string, number] = ["New York", 10001];

// This is very common for "Pairs" or "Coordinate" data.
let coordinate: [number, number] = [40.7128, -74.0060];

console.log("Current Fleet:", vehicles);
console.log("First mileage record:", mileage[0]);
console.log(`Location: ${locationInfo[0]}, Zip: ${locationInfo[1]}`);

/**
 * EXERCISE 2:
 * 1. Create an array called 'fuelPrices' that only accepts numbers.
 * 2. Create a tuple called 'statusUpdate' that holds a boolean (isFixed) and a string (notes).
 * 3. Try to access an index that doesn't exist in your tuple and see if TS warns you.
 * 
 * TO RUN: npx ts-node module2_collections.ts
 */
