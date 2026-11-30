// Immutability in JS means Data is not modified directly, instead new copies are made

// Object Immutability
const user = {name: 'Lanz', age: 28}
const newUser = {...user, age: 29};

console.log(user);
console.log(newUser);

// Array Immutability
const notes = ['First Note', 'Second Note'];
const newNotes = [...notes, 'Third Note']

console.log(newNotes);

