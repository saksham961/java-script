// For loop
for (let i = 1; i <= 10; i++) {
    console.log("hello")
}

// Printing numbers from 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log(i)
}

// Printing negative numbers
for (let i = -1; i >= -5; i--) {
    console.log(i)
}

// Break statement
for (let i = 1; i <= 5; i++) {
    if (i == 4)
        break;
    else {
        console.log(i)
    }
}
// Output: 1, 2, 3

// Continue statement
for (let i = 1; i <= 5; i++) {
    if (i == 2)
        continue;
    else {
        console.log(i)
    }
}
// Output: 1, 3, 4, 5

// While loop
let i = 1;
while (i <= 10) {
    console.log(i);
    i++
}

// While loop with break statement
let a = 1;
while (a <= 10) {
    console.log("hello")
    if (a == 5) {
        break;
    }
    a++
}
// Prints hello 5 times


//Multiplication table
for(i=1;i<=10;i++){
    console.log(7,"x",i,"=",7*i)
}

