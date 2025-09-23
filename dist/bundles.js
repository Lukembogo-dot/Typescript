"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bundles = () => {
    console.log("Welcome! Here is our available data bundles offers:");
    let dataBundles;
    switch (dataBundles) {
        case { name: "Daily Bundle", price: 10, validity: "1 Day" }:
            console.log(`Offer: ${dataBundles.name}, Price: Ksh ${dataBundles.price}, Validity: ${dataBundles.validity}`);
            break;
        case { name: "Weekly Bundle", price: 50, validity: "7 Days" }:
            console.log(`Offer: ${dataBundles.name}, Price: Ksh ${dataBundles.price}, Validity: ${dataBundles.validity}`);
            break;
        case { name: "Monthly Bundle", price: 200, validity: "30 Days" }:
            console.log(`Offer: ${dataBundles.name}, Price: Ksh ${dataBundles.price}, Validity: ${dataBundles.validity}`);
            break;
        default:
            console.log("No data bundles available at the moment.");
            break;
    }
};
exports.default = bundles;
