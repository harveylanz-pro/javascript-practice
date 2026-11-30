// Optional Chaining - safely access nested properties without throwing an error
const user = {name: 'Lanz'};

console.log(user.address?.city);

// Nullish Coalescing - sets a fallback value when an expression is null or undefined
console.log(user.address?.city ?? "Unknown Address");