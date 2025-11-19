/*
Given a valid (IPv4) IP address, return a defanged version of that IP address.

A defanged IP address replaces every period "." with "[.]".
*/

// Method 1: Using split and join
var defangIPaddr1 = function (address) {
    return address.split('.').join('[.]');
};

// Method 2: Using replace with regex
var defangIPaddr2 = function (address) {
    return address.replace(/\./g, '[.]');
};

// Method 3: Using for loop and string concatenation
var defangIPaddr3 = function (address) {
    let result = '';
    for (let char of address) {
        result += char === '.' ? '[.]' : char;
    }
    return result;
};

// Method 4: Using Array.map
var defangIPaddr4 = function (address) {
    return [...address].map(char => char === '.' ? '[.]' : char).join('');
};

// Method 5: Using reduce
var defangIPaddr5 = function (address) {
    return [...address].reduce((acc, char) => acc + (char === '.' ? '[.]' : char), '');
};

// Testing all methods
const testIP = "1.1.1.1";
console.log("Method 1:", defangIPaddr1(testIP));
console.log("Method 2:", defangIPaddr2(testIP));
console.log("Method 3:", defangIPaddr3(testIP));
console.log("Method 4:", defangIPaddr4(testIP));
console.log("Method 5:", defangIPaddr5(testIP));

console.log(defangIPaddr1("255.100.50.0"))
console.log(defangIPaddr2("255.100.50.0"))
console.log(defangIPaddr3("255.100.50.0"))
console.log(defangIPaddr4("255.100.50.0"))
console.log(defangIPaddr5("255.100.50.0"))