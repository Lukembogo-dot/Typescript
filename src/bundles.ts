import * as readline from 'readline'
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


    rl.question("Choose your desired bundle", (answer) =>{
        const choice = parseInt(answer);
        // mainmenu()/;
        switch(choice){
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
        }
    
        )
    })

     });
    
    rl.close
    }
    export default bundles

