/**
 * MODULE 8: GENERICS (THE "PRO" FEATURE)
 * 
 * Generics allow you to write code that works with ANY type, 
 * while still maintaining full type safety.
 */

// 1. A Generic Function
// The <T> is a placeholder for a type that will be decided when the function is called.
function getFirstItem<T>(items: T[]): T | undefined {
    return items[0];
}

const names = ["Alice", "Bob", "Charlie"];
const firstName = getFirstItem(names); // TS knows 'firstName' is a string

const numbers = [10, 20, 30];
const firstNumber = getFirstItem(numbers); // TS knows 'firstNumber' is a number

// 2. A Generic Class
// This "Box" can hold anything!
class StorageContainer<T> {
    private contents: T[] = [];

    public addItem(item: T): void {
        this.contents.push(item);
    }

    public getAllItems(): T[] {
        return this.contents;
    }
}

// Using it for strings:
const stringStorage = new StorageContainer<string>();
stringStorage.addItem("Tire");
stringStorage.addItem("Engine");

// Using it for numbers:
const numberStorage = new StorageContainer<number>();
numberStorage.addItem(100);

console.log("Strings:", stringStorage.getAllItems());
console.log("Numbers:", numberStorage.getAllItems());

/**
 * EXERCISE 8:
 * 1. Create a generic function 'wrapInArray<T>' that takes a single item and returns it inside an array [item].
 * 2. Create a generic interface 'ApiResponse<T>' that has 'data: T' and 'status: number'.
 * 3. Use that interface for a user response: ApiResponse<{ name: string }>.
 * 
 * TO RUN: npx ts-node module8_generics.ts
 */
