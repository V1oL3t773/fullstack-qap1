const { generatePassword, parseArguments } = require("./passwordGenerator");

describe('Password Generator Logic', () => {
    test('The generated password is of the correct length', () => {
        const length = 12;
        const password = generatePassword(length, true, false);
        expect(password.length).toBe(length);
    });

    test('Defaults to lowercase when no flags are provided', () => {
        const options = parseArguments([]);
        expect(options.useLowercase).toBe(true);
        expect(options.length).toBe(8);
    });
});

describe('Error Handling and Validation', () => {
    test('Throws informative error when --length is not a number', () => {
        //wrap the call in function to catch
        expect(() => {
            parseArguments(['--length', 'abc']);
        }).toThrow("The --length flag requires a numeric value.");
    });

    test('Throws error for negative or zero length', () => {
        expect(() => {
            parseArguments(['--length', '0']);
        }).toThrow("Please provide a password length between 1 and 2048.");
    });

    test('Throws error for unknown flags', () => {
        expect(() => {
            parseArguments(['--invalid-flag']);
        }).toThrow("Unknown option: --invalid-flag");
    });

    test('Throws error when --length is provided without a value', () => {
        expect(() => {
            parseArguments(['--length']);
        }).toThrow("The --length flag requires a numeric value.");
    });
});
//testing should be okay (worked for the things i tested) <-delete when finished