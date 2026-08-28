function hello(name, callback) {
    console.log(`Hello, ${name}!`);
    setTimeout(() => {
        callback();
    }, 2000); // Simulating an asynchronous operation with a 2-second delay
}
function greeting() {
    console.log("Welcome to the callback function example.");
}
hello("Prashant", greeting);