function greet(name) {
    return `Hello, ${name}!`;
}

// Export the function so other files can use it.
module.exports = { greet };

// Run this only when index.js is executed directly.
if (require.main === module) {
    console.log(greet("CI/CD"));
}