// Normal Function
function getRectangleArea(width, height) {
    return width * height;
}

//console.log(getRectangleArea(5, 5));

// Arrow Function - shortcut function
const getArea = (width, height) => width * height;
console.log(getArea(6,6));
const printHello = () => console.log("Hello Lanz");
printHello();