function fizzBuzz(n) {
    // validate input to avoid runtime errors
    n = Number(n);
    if (!Number.isFinite(n) || n < 1) {
        throw new Error("n must be a positive integer");
    }
    n = Math.floor(n);
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

// export for Node.js require
if (typeof module !== "undefined" && module.exports) {
    module.exports = fizzBuzz;
}