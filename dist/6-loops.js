"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const loops = () => {
    console.log("Demonstrating loops in TypeScript:");
    for (const pyramidString of ["  *  ", " *** ", "*****"]) {
        console.log(`For Loop iteration: ${pyramidString}`);
    }
};
exports.default = loops;
