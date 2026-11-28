const today = new Date();
const phTime = today.getHours();


console.log(phTime);

if (phTime < 12) {
    console.log("Good morning")
} else if (phTime >= 12 && phTime <=18) {
    console.log("Good Afternoon")
} else { 
    console.log("Good Evening")
}