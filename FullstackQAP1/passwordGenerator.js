/**
 * Generates a random password based on the provided options.
 */
function generatePassword(length, useLowercase, useNumbers) {
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    
    let charset = '';
    if (useLowercase) charset += lowercaseChars;
    if (useNumbers) charset += numberChars;

    //if neither is provided, default to lowercase
    if (charset === '') charset = lowercaseChars;

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    return password;
}

//parse CLI arguments and validate input
function parseArguments(args) {
    const options = {
        length: 8,
        useLowercase: false,
        useNumbers: false,
        showHelp: false
    };

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];

        if (arg === '--help') {
            options.showHelp = true;
            return options;
        }

        if (arg === '--length') {
            const nextVal = args[i + 1];
            const parsedLength = parseInt(nextVal);

            //error handling, check if length is missing or not a number
            if (nextVal === undefined || isNaN(parsedLength)) {
                throw new Error("The --length flag requires a numeric value. Example: --length 12");
            }
            //error handling, check if length is a realistic positive number
            if (parsedLength <= 0 || parsedLength > 2048) {
                throw new Error("Please provide a password length between 1 and 2048.");
            }

            options.length = parsedLength;
            i++;
        } else if (arg === '--lowercase') {
            options.useLowercase = true;
        } else if (arg === '--numbers') {
            options.useNumbers = true;
        } else {
            //error handling, unknown flags
            throw new Error(`Unknown option: ${arg}. Use --help to see available commands.`);
        }
    }

    //default to lowercase if no character types are selected
    if (!options.useLowercase && !options.useNumbers) {
        options.useLowercase = true;
    }

    return options;
}

//main execution
if (require.main === module) {
    const userArguments = process.argv.slice(2);
    
    try {
        const options = parseArguments(userArguments);

        if (options.showHelp) {
            console.log(`
            Password Generator CLI
            ----------------------
            Usage: node passwordGenerator.js [options]

            Options:
            --help             Show this help message
            --length <number>  Set password length (default: 8)
            --lowercase        Include lowercase letters
            --numbers          Include numbers
            `);
        } else {
            const password = generatePassword(options.length, options.useLowercase, options.useNumbers);
            console.log(`\x1b[32mSuccess!\x1b[0m Your password is: ${password}`);
        }
    } catch (error) {
        //catches "throw new error" message from parseArguments
        console.error(`\x1b[31m[Input Error]\x1b[0m ${error.message}`);
        process.exit(1); //exit with failure code
    }
}

module.exports = { 
    generatePassword, parseArguments 
};