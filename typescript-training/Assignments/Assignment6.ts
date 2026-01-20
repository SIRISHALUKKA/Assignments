function isPrime(n:number) {
    if (n <= 1) {
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

// Test
let number = 25;

if (isPrime(number)) {
    console.log(number + " is a Prime Number");
} else {
    console.log(number + " is NOT a Prime Number");
}