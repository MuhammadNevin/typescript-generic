// Generic Typescript
// Learn Generic
describe("Generic", () => {
    class GenericData {
        value;
        constructor(value) {
            this.value = value;
        }
        // Function generic in class
        get() {
            return this.value;
        }
        set(value) {
            this.value = value;
        }
    }
    it("should accept specific type values", async () => {
        const stringData = new GenericData("Hello Generic");
        // stringData.value = 123; // Error: Type 'number' is not assignable to type 'string'
        console.log(stringData.value.toUpperCase()); // Works fine
        const numberData = new GenericData(456);
        // numberData.value = "Another String"; // Error: Type 'string' is not assignable to type 'number'
        console.log(numberData.value.toFixed(2)); // Works fine
        expect(stringData.value).toBe("Hello Generic");
        expect(numberData.value).toBe(456);
    });
    // Generic Function
    function create(value) {
        return value;
    }
    it("should create values with generic function", async () => {
        const str = create("Generic Function");
        const num = create(789);
        expect(str).toBe("Generic Function");
        expect(num).toBe(789);
    });
    // Multiple Generic Type
    class Pair {
        first;
        second;
        constructor(first, second) {
            this.first = first;
            this.second = second;
        }
    }
    it("should handle multiple generic types", async () => {
        const pair = new Pair("Age", 30);
        console.log(`First: ${pair.first}, Second: ${pair.second}`);
        expect(pair.first).toBe("Age");
        expect(pair.second).toBe(30);
    });
    // Optional Generic Type
    it("should handle optional generic type", async () => {
        const pair = new Pair(10, "Ten"); // TypeScript infers T as number and U as string
        console.log(`First: ${pair.first}, Second: ${pair.second}`);
        expect(pair.first).toBe(10);
        expect(pair.second).toBe("Ten");
        // pair.first = "Twenty"; // Error: Type 'string' is not assignable to type 'number'
    });
    // Generic Class Tanpa Constructor Parameter
    class SimpleGeneric {
        _value;
        setValue(value) {
            this._value = value;
        }
        getValue() {
            return this._value;
        }
    }
    it("should handle generic class without constructor parameter", async () => {
        const generic = new SimpleGeneric();
        generic.setValue("Test");
        // generic.setValue(100); // Overwrite with number, Error: Type 'number' is not assignable to type 'string'
        // generic.setValue(true); // Overwrite with boolean, Error: Type 'boolean' is not assignable to type 'string'
        expect(generic.getValue().toUpperCase()).toBe("TEST"); // Error: Property 'toUpperCase' does not exist on type 'boolean'
    });
    // Generic Parameter Default
    class DefaultGeneric {
        value;
        setValue(value) {
            this.value = value;
        }
        getValue() {
            return this.value;
        }
    }
    it("should use default generic type", async () => {
        const defaultGeneric = new DefaultGeneric();
        defaultGeneric.setValue("Default String");
        // defaultGeneric.setValue(200); // Error: Type 'number' is not assignable to type 'string'
        expect(defaultGeneric.getValue().toUpperCase()).toBe("DEFAULT STRING");
    });
    // Generic Constraint
    class EmployeeData {
        employee;
        constructor(employee) {
            this.employee = employee;
        }
    }
    it("should enforce generic constraints", async () => {
        const emp = new EmployeeData({ name: "Alice", age: 28 });
        const mgr = new EmployeeData({ name: "Bob", age: 35, department: "Sales" });
        const vp = new EmployeeData({ name: "Charlie", age: 40, department: "Marketing", region: "West" });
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
    // Array
    it("should handle generic collections", async () => {
        const stringArray = ["One", "Two", "Three"];
        const numberArray = [1, 2, 3];
        stringArray.push("Four");
        numberArray.push(4);
        expect(stringArray.length).toBe(4);
        expect(numberArray.length).toBe(4);
    });
    // Set
    it("should handle generic Set collection", async () => {
        const stringSet = new Set();
        stringSet.add("A");
        stringSet.add("B");
        stringSet.add("C");
        stringSet.add("A"); // Duplicate, will be ignored
        expect(stringSet.size).toBe(3);
        expect(stringSet.has("B")).toBe(true);
    });
    // Map
    it("should handle generic Map collection", async () => {
        const numberMap = new Map();
        numberMap.set("One", 1);
        numberMap.set("Two", 2);
        numberMap.set("Three", 3);
        expect(numberMap.size).toBe(3);
        expect(numberMap.get("Two")).toBe(2);
    });
    // Generic Promise
    // Promise Function
    async function fetchData(data, delay) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (data) {
                    resolve(data);
                }
                else {
                    reject("No data");
                }
            }, delay);
        });
    }
    it("should handle generic Promise", async () => {
        const stringPromise = fetchData("Hello Promise", 100);
        const numberPromise = fetchData(12345, 100);
        try {
            await expect(stringPromise).resolves.toBe("Hello Promise");
            await expect(numberPromise).resolves.toBe(12345);
        }
        catch (error) {
            console.error("Promise rejected:", error);
        }
    });
});
export {};
//# sourceMappingURL=generic.test.js.map