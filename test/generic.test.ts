// Generic Typescript

// Learn Generic
// This test suite demonstrates the use of generics in TypeScript. Generics allow us to create reusable components that work with a variety of types.
describe("Generic", () => {
    class GenericData<T> {
        value: T;

        constructor(value: T) {
            this.value = value;
        }

        // Function generic in class
        // This method returns the value of the generic type T.
        get(): T {
            return this.value;
        }

        // This method sets the value of the generic type T.
        set(value: T): void {
            this.value = value;
        }
    }

    it("should accept specific type values", async () => {
        // Demonstrates the use of a generic class with specific types.
        const stringData = new GenericData<string>("Hello Generic");
        // stringData.value = 123; // Error: Type 'number' is not assignable to type 'string'
        console.log(stringData.value.toUpperCase()); // Works fine

        const numberData = new GenericData<number>(456);
        // numberData.value = "Another String"; // Error: Type 'string' is not assignable to type 'number'
        console.log(numberData.value.toFixed(2)); // Works fine

        expect(stringData.value).toBe("Hello Generic");
        expect(numberData.value).toBe(456);
    });
    
    // Generic Function
    // This function demonstrates a generic function that returns the same type as the input.
    function create <T>(value: T): T {
        return value;
    }

    it("should create values with generic function", async () => {
        const str = create<string>("Generic Function");
        const num = create<number>(789);

        expect(str).toBe("Generic Function");
        expect(num).toBe(789);
    });

    // Multiple Generic Type
    // This class demonstrates the use of multiple generic types.
    class Pair<T, U> {
        constructor(public first: T, public second: U) {}
    }

    it("should handle multiple generic types", async () => {
        const pair = new Pair<string, number>("Age", 30);

        console.log(`First: ${pair.first}, Second: ${pair.second}`);
        expect(pair.first).toBe("Age");
        expect(pair.second).toBe(30);
    });

    // Optional Generic Type
    // This test demonstrates TypeScript's ability to infer generic types.
    it("should handle optional generic type", async () => {
        const pair = new Pair(10, "Ten"); // TypeScript infers T as number and U as string

        console.log(`First: ${pair.first}, Second: ${pair.second}`);
        expect(pair.first).toBe(10);
        expect(pair.second).toBe("Ten");

        // pair.first = "Twenty"; // Error: Type 'string' is not assignable to type 'number'
    });

    // Generic Class Without Constructor Parameter
    // This class demonstrates a generic class without a constructor parameter.
    class SimpleGeneric<T> {
        private _value?: T;

        setValue(value: T): void {
            this._value = value;
        }

        getValue(): T | undefined {
            return this._value;
        }   
    }

    it("should handle generic class without constructor parameter", async () => {
        const generic = new SimpleGeneric<string>()
        generic.setValue("Test");
        // generic.setValue(100); // Overwrite with number, Error: Type 'number' is not assignable to type 'string'
        // generic.setValue(true); // Overwrite with boolean, Error: Type 'boolean' is not assignable to type 'string'

        expect(generic.getValue()!.toUpperCase()).toBe("TEST"); // Error: Property 'toUpperCase' does not exist on type 'boolean'
    });

    // Generic Parameter Default
    // This class demonstrates the use of default generic types.
    class DefaultGeneric<T = string> {
        private value?: T;

        setValue(value: T): void {
            this.value = value;
        }

        getValue(): T | undefined {
            return this.value;
        }
    }
    it("should use default generic type", async () => {
        const defaultGeneric = new DefaultGeneric();
        defaultGeneric.setValue("Default String");
        // defaultGeneric.setValue(200); // Error: Type 'number' is not assignable to type 'string'
        expect(defaultGeneric.getValue()!.toUpperCase()).toBe("DEFAULT STRING");
    });

    // Generic Constraint
    // This section demonstrates the use of constraints in generics.
    interface Employee {
        name: string;
        age: number;
    }

    interface Manager extends Employee {
        department: string;
    }

    interface VP extends Manager {
        region: string;
    }

    // Generic Constraint
    class EmployeeData<T extends Employee> { // T must be Employee or its subtype
        constructor(public employee: T) {}
    }

    it("should enforce generic constraints", async () => {
        const emp = new EmployeeData<Employee>({ name: "Alice", age: 28 });
        const mgr = new EmployeeData<Manager>({ name: "Bob", age: 35, department: "Sales" });
        const vp = new EmployeeData<VP>({ name: "Charlie", age: 40, department: "Marketing", region: "West" });

        // Invalid cases
        // const invalidEmp = new EmployeeData<string>("Not an Employee"); // Error: Type 'string' does not satisfy the constraint 'Employee'.
        // const invalidMgr = new EmployeeData<{}>({}); // Error: Type '{}' does not satisfy the constraint 'Employee'.

        console.log(emp.employee.name); // Works fine
        console.log(mgr.employee.department); // Works fine
        console.log(vp.employee.region); // Works fine

        expect(emp.employee.age).toBe(28);
        expect(mgr.employee.department).toBe("Sales");
        expect(vp.employee.region).toBe("West");
    });

    // Generic Collection
    // This section demonstrates the use of generics with collections.
    // Array
    it("should handle generic collections", async () => {
        const stringArray: Array<string> = ["One", "Two", "Three"];
        const numberArray: Array<number> = [1, 2, 3];
        
        
        stringArray.push("Four");
        numberArray.push(4);

        expect(stringArray.length).toBe(4);
        expect(numberArray.length).toBe(4);
    });

    // Set
    it("should handle generic Set collection", async () => {
        const stringSet: Set<string> = new Set<string>();
        stringSet.add("A");
        stringSet.add("B");
        stringSet.add("C");
        stringSet.add("A"); // Duplicate, will be ignored
        
        expect(stringSet.size).toBe(3);
        expect(stringSet.has("B")).toBe(true);
    });

    // Map
    it("should handle generic Map collection", async () => {
        const numberMap: Map<string, number> = new Map<string, number>();
        numberMap.set("One", 1);
        numberMap.set("Two", 2);
        numberMap.set("Three", 3);

        expect(numberMap.size).toBe(3);
        expect(numberMap.get("Two")).toBe(2);
    });

    // Generic Promise
    // This section demonstrates the use of generics with Promises.
    // Promise Function
    async function fetchData<T>(data: T, delay: number): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            setTimeout(() => {
                if (data) {
                    resolve(data);
                } else {
                    reject("No data");
                }
            }, delay);
        });
    }

    it("should handle generic Promise", async () => {
        const stringPromise = fetchData<string>("Hello Promise", 100);
        const numberPromise = fetchData<number>(12345, 100);
        
        try {
            await expect(stringPromise).resolves.toBe("Hello Promise");
            await expect(numberPromise).resolves.toBe(12345);
        } catch (error) {
            console.error("Promise rejected:", error);
        }
    });
});