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
const _3_objects_arrays_1 = require("./3-objects-arrays");
const _4_interface_1 = require("./4-interface");
const _5_type_alliances_1 = __importDefault(require("./5-type-alliances"));
const bundles_1 = __importDefault(require("./bundles"));
(0, _4_interface_1.myInterface)();
(0, _3_objects_arrays_1.ObjectArray)();
(0, _5_type_alliances_1.default)();
(0, bundles_1.default)();
