"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const safaricom = () => {
    console.log("Safaricom is the best telco in Kenya");
    function displayservices() {
        console.log("1. Voice Call");
        console.log("2. SMS");
        console.log("3. Data");
        console.log("4. M-Pesa");
        console.log("5. Lipa na M-Pesa");
    }
    function accessService(services) {
        if (services === 1) {
            return "You have selected Voice Call";
        }
        else if (services === 2) {
            return "You have selected SMS";
        }
        else if (services === 3) {
            return "You have selected Data";
        }
        else if (services === 4) {
            return "You have selected M-Pesa";
        }
        else if (services === 5) {
            return "You have selected Lipa na M-Pesa";
        }
        else {
            return "Invalid service selected";
        }
    }
    displayservices();
    let selectedService = accessService(10);
    console.log(`\n${selectedService}`);
};
exports.default = safaricom;
