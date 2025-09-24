"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sum = void 0;
const sum = (a, b) => {
    return a + b;
};
exports.sum = sum;
console.log((0, exports.sum)(2, 4));
console.log("Hello, World!");
console.log("This is a TypeScript project setup with tsx!");
const bundles_1 = __importDefault(require("./bundles"));
//fetchPosts();
//destructuringExample();
//safaricom();
//loops();
//myInterface();
//ObjectArray();
//alliances();
(0, bundles_1.default)();
