const bundles = () => {
    console.log("Welcome! Here is our available data bundles offers:");
   
    function displayBundles(): void {
        console.log("1. Daily Bundle: 100MB for ksh 10");
        console.log("2. Weekly Bundle: 500MB for ksh 50");
        console.log("3. Weekly Bundle: 1GB for ksh 100");
        console.log("4. Monthly Bundle: 10GB for ksh 500");
        console.log("5. Monthly Bundle: 20GB for ksh 1000");
        console.log("This offer is valid for 30 days.");
    }

    function getBundlePrice(offers: number): string{
        switch (offers) {
            case 1:
                return "Daily Bundle: 100MB for ksh 10";
            case 2:
                return "Weekly Bundle: 500MB for ksh 50";
            case 3:
                return "Weekly Bundle: 1GB for ksh 100";
            case 4:
                return "Monthly Bundle: 10GB for ksh 500";
            case 5:
                return "Monthly Bundle: 20GB for ksh 1000";
            default:
                return "Invalid bundle";
        }
    }
    displayBundles();
    let selectedBundle = getBundlePrice(8);
    console.log(`\nYou have selected: ${selectedBundle}`);
}
export default bundles;