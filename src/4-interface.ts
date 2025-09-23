
const myInterface = () => {

    interface Person {
        name: string;
        age: number;
        greet(): void;
    }

    interface Employee extends Person {
        employeeId: number;
        department: string;
        position: string;
    }
    const employee: Employee = {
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
export { myInterface };