export const destructuringExample = () => {

    const numbers = [1, 2, 3];
    const [first, second, third] = numbers;
    console.log(`First: ${first}, Second: ${second}, Third: ${third}`);
    console.log(`Sum: ${first + second + third}`);

}