const notes = [
    {title: 'Meeting Notes', content: 'Pending Deployment Documentation', isDone: true},
    {title: 'Grocery Notes', content: 'Chicken, Vegetables, Fruits, Rice', isDone: true},
    {title: 'Daily Plan', content: 'Pray, Workout, Code', isDone: false},
    {title: 'Workout Routine', content: 'Chest, Shoulder, Legs', isDone: false}
];

// Map method
const noteTitles = notes.map( (note, index) => `${index + 1}. ${note.title}`);
console.log(noteTitles);

// Filter method
const doneNotes = notes.filter( (note) => note.isDone).map( (note) => note.title);
console.log(doneNotes);

// Reduce method
const totalCharacters = notes.reduce((total, note) => total + note.content.length, 0);
console.log(totalCharacters);

// For-Each - doesn't return an array unlike the 3 previous methods
notes.forEach((note) => console.log(note.title));

console.table(notes);