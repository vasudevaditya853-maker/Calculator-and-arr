// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

// console.log("Start sm
// all. Ship something.");

// for (let  i = 1; i <= 5; i++){
// let a = ''
// for (let j = 1; j <= i; j++){
// a += '* '
// }
// console.log(a)
// }


// for (let i = 1; i <= 5; i++){
// let result = ''
// for (let j = 1; j <= i; j++){
//  result += j+ " "

// }
// console.log(result)
// }

for (let i = 1; i <= 5; i++){
let result = ''
for (let j = 1; j <= i; j++){
 result += i + ' '

}
console.log(result)
}








let password = "1234"
let user_pass = prompt("Enter password: ")

let i = 0;
while(password != user_pass){
    i++;
    if(i == 3){
        console.log("Too many times password attempted!!")
        break;
    }
    console.log("Incorrect Password! Please try again!")
    user_pass = prompt("Enter password: ")
}

console.log("Login successful!")







