"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const bundles = () => {
    console.log("Welcome! Here is our available data bundles offers:");
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.question("Hello! Welcome: ", (answer) => {
        console.log(`Hey: ${answer}, you are welcome to Safaricom's data bundles offers.`);
        console.log("1GB @ Ksh. 100");
        console.log("2GB @ Ksh. 200");
        console.log("3GB @ Ksh. 300");
        console.log("4GB @ Ksh. 400");
        console.log("5GB @ Ksh. 500");
        rl.question("Choose your desired bundle", (answer) => {
            const choice = parseInt(answer);
            // mainmenu()/;
            switch (choice) {
                case 1:
                    console.log("You have successfully purchased 1GB");
                    break;
                case 2:
                    console.log("You have successfully purchased 2GB");
                    break;
                case 3:
                    console.log("You have successfully purchased 3GB");
                    break;
                case 4:
                    console.log("You have successfully purchased 4GB");
                    break;
                case 5:
                    console.log("You have successfully purchased 5GB");
                    break;
                default:
                    console.log("Invalid bundle selected");
                    break;
            }
            rl.question("Do you want to continue?", (answer) => {
                if (answer.toLowerCase() === "yes") {
                    bundles();
                }
            });
        });
    });
    rl.close;
};
exports.default = bundles;
