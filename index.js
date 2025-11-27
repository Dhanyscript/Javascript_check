// REVERSE A STRING
function reverseString(str) {
    return str.split('').reverse().join('');
}

// COUNT CHARACTERS
function countCharacters(str) {
    return str.length;
}

// CAPITALIZE FIRST LETTER
function capitalizeFirstLetter(str) {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// FIND MINIMUM AND MAXIMUM IN ARRAY
function findMinMax(arr) {
    if (arr.length === 0) return null;
    return {
        min: Math.min(...arr),
        max: Math.max(...arr)
    };
}

// SUM OF ARRAY
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// FILTER ARRAY
function filterArray(arr, callback) {
    return arr.filter(callback);
}

// FACTORIAL
function factorial(n) {
    if (n < 0) return null;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// PRIME NUMBER CHECK
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// FIBONACCI SEQUENCE
function fibonacci(n) {
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
}