// Learn Generic
// No Generic
describe("No Generic", () => {
    class Data {
        value: any;
        constructor(value: any) {
            this.value = value;
        }
    }
    it("should accept all values", async () => {
        const data = new Data("Hello Generic");
        data.value = 123; // Accept number

        // Data Uppercase the value
        console.log(data.value.toUpperCase()); // Error because number has no method toUpperCase
    });
});
