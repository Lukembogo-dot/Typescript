"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.myInterface = void 0;
const myInterface = () => {
    const employee = {
        name: "Alice",
        age: 30,
        employeeId: 123,
        department: "Engineering",
        position: "Software Engineer",
        greet: () => {
            console.log(`Hello, my name is ${employee.name} and I work as a ${employee.position} in the ${employee.department} department.`);
        }
    };
    employee.greet();
};
exports.myInterface = myInterface;
