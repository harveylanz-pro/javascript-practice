// Example of Destructuring Arrays
const notes = [
    {title: 'Meeting Notes', content: 'Pending Deployment Documentation'},
    {title: 'Grocery Notes', content: 'Chicken, Vegetables, Fruits, Rice'},
    {title: 'Daily Plan', content: 'Pray, Workout, Code'},
    {title: 'Workout Routine', content: 'Chest, Shoulder, Legs'}
];

const [firstNote, secondNote, ...otherNotes] = notes;

console.log(firstNote);
console.log(secondNote.content);
console.log(otherNotes);

// Example of Destructuring Objects
const book = {
    title: 'Five Moves',
    author: 'PBD',
    dateOfPublication: new Date('2020-12-24').toLocaleDateString()
};

const {author, dateOfPublication: publishedDate} = book;

console.log(author);
console.log(publishedDate);

// Example of Destructuring Nested Objects and Arrays
const user = {
    name: 'Lanz',
    address: {city: 'Naic', province: 'Cavite'},
    hobbies: ['Reading', 'Walking', 'Coding']
};

const {name, address: {city, province}, hobbies: firstHobby} = user;
console.log(`I am ${name} and I live in ${city}, ${province}. My hobby is ${firstHobby}`);