/**
 * MODULE 4: FUNCTIONS & RETURN TYPES
 * 
 * In Python: `def greet(name): return f"Hello {name}"`
 * In TypeScript, we define what goes IN and what comes OUT.
 */

// 1. Basic Function with Type Annotations
// (name: string) -> Input is a string
// : string -> Output must be a string
function calculateMaintenance(mileage: number, vehicleName: string): string {
    const costPerMile = 0.5;
    const totalCost = mileage * costPerMile;
    return `Maintenance for ${vehicleName}: $${totalCost}`;
}

// 2. Optional and Default Parameters
// 'notes' is optional (?), 'discount' has a default value of 0.
function finalizeInvoice(amount: number, notes?: string, discount: number = 0): number {
    console.log(`Processing invoice... ${notes || "No notes"}`);
    return amount - discount;
}

// 3. Arrow Functions (The modern way)
const logFleetStatus = (count: number): void => {
    // 'void' means this function returns NOTHING.
    console.log(`Fleet Status: ${count} vehicles currently active.`);
};

// 4. Using the functions
const result = calculateMaintenance(10000, "Truck-A");
console.log(result);

const total = finalizeInvoice(500, "Fast payment", 50);
console.log(`Final Total: $${total}`);

logFleetStatus(15);

/**
 * EXERCISE 4:
 * 1. Create a function 'isFuelLow' that takes 'level' (number) and returns a boolean.
 * 2. It should return 'true' if the level is less than 20, otherwise 'false'.
 * 3. Create an arrow function that takes a name and prints it (returns 'void').
 * 
 * TO RUN: npx ts-node module4_functions.ts
 */
