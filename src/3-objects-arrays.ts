export const ObjectArray = () => {
    const person: { name: string; age: number; city: string; hobbies: string[] } = {
        name: "Luke",
        age: 23,
        city: "Nyeri",
        hobbies: ["coding", "reading", "gaming"],
    };
    console.log('\nhobbies:', person.hobbies[1]);

    const printPersonInfo = (person: { name: string; age: number; city: string; hobbies: string[] }) => {
        console.log(`Name: ${person.name}`);
        console.log(`Age: ${person.age}`);
        console.log(`City: ${person.city}`);
        console.log(`Hobbies: ${person.hobbies.join(", ")}`);
    };

    const car = {
        make: "Toyota",
        model: "Corolla",
        year: 2020,
        features: ["Bluetooth", "Backup Camera", "Cruise Control"],
        start: function () {
            console.log("Car started");
        },
        stop: function () {
            console.log("Car stopped");
        }
    };
    console.log(`Car details: ${car.make} ${car.model}, ${car.year}`);
    car.start();
    car.stop();

    let colors: string[] = ["red", "green", "blue"];
    let numbers: Array<number> = [1, 2, 3, 4, 5];

    console.log ("\nArrays");
    console.log('Numbers:', numbers);
    printPersonInfo(person);
const RegistrationForm: [string, number, string, boolean] = ["Luke", 30, "Nyeri", true];
console.log('\nRegistration Form:', RegistrationForm[0]);
};

