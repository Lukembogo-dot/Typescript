"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.destructuringExample = void 0;
const destructuringExample = () => {
    const numbers = [1, 2, 3];
    const [first, second, third] = numbers;
    console.log(`First: ${first}, Second: ${second}, Third: ${third}`);
    console.log(`Sum: ${first + second + third}`);
};
exports.destructuringExample = destructuringExample;
