# 🚀 TypeScript Language Masterclass

Welcome to the TypeScript Masterclass! This project is designed to teach you TypeScript like you would learn Python: focusing on logic, syntax, and data structures.

## 🛠️ Getting Started from Scratch

If you were to start this project yourself on a new computer, here are the exact steps:

### 1. Initialize the Project
First, you need to create a `package.json` file, which is like Python's `requirements.txt` but more powerful.
```bash
npm init -y
```

### 2. Install TypeScript
We need to install the TypeScript compiler and `ts-node` (which lets us run TypeScript files directly).
```bash
npm install typescript ts-node @types/node --save-dev
```
*   `typescript`: The actual language compiler.
*   `ts-node`: A helper to run TS files instantly.
*   `@types/node`: Tells TypeScript about basic Node.js functions.

### 3. Initialize TypeScript Settings
Create a `tsconfig.json` file. This is the "brain" of your project settings.
```bash
npx tsc --init
```

---

## 🏃 How to Run the Code

To run any of the tutorial modules, use the following command in your terminal:

```bash
npx ts-node <filename>.ts
```

**Example:**
```bash
npx ts-node module1_primitives.ts
```

---

## 📚 Course Modules

| Module | Topic | Description |
| :--- | :--- | :--- |
| [Module 1](module1_primitives.ts) | **Variables & Primitives** | Strings, Numbers, Booleans, and `let` vs `const`. |
| [Module 2](module2_collections.ts) | **Collections** | Arrays and Tuples (Typed Lists). |
| [Module 3](module3_interfaces.ts) | **Interfaces** | Designing "Shapes" for your data objects (Typed Dictionaries). |
| [Module 4](module4_functions.ts) | **Functions** | Logic, parameters, and return types. |
| [Module 5](module5_classes.ts) | **Classes & OOP** | Objects, access modifiers, and constructors. |
| [Module 6](module6_inheritance.ts) | **Inheritance** | Extending classes and method overriding. |
| [Module 7](module7_enums_unions.ts) | **Enums & Unions** | Restricting variables to specific sets of values. |
| [Module 8](module8_generics.ts) | **Generics** | Reusable, type-safe logic for any data type. |

---

## 💡 Common Mistakes & Tips

*   **Type Mismatch**: In Python, `x = 5; x = "hello"` works. In TypeScript, this will cause an error!
*   **The Compiler is your Friend**: If you see red squiggly lines, it means TypeScript is protecting you from a bug before you even run the code.
*   **Case Sensitivity**: Like Python, TypeScript is case-sensitive (`MyVariable` is not the same as `myvariable`).

Happy Coding! 🚀
