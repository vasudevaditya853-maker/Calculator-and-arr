// object
// creating object
let studentRecord = {
    name : 'Ram',
    age : 12,
    grade : 5,
    rollNo : 10,
    address : "Mustang"
    
}
// accessing Object

// console.log(studentRecord)

console.log(studentRecord.age)


console.log(studentRecord)


// updating property
studentRecord.height = 5.5;

console.log(studentRecord)

studentRecord.eyescolor = 'black'

console.log('The eye color of student is ', studentRecord.eyescolor)


// Deleteing property

delete studentRecord.eyescolor

console.log(studentRecord)

delete studentRecord

console.log(studentRecord)


// creating object from alternate method

const person = new Object()
person.name = 'aditya'
person.age = 12



for(let key in person){
    console.log(key + ": " + person[key])
}

const persons = [{
    name: "ram",
    age: 4,
},
{
 name: "Sita",
 age: 5
}]

console.log(persons[1].name)





// Function in Object

const person ={
    name: 'aditya',
    age: 15,
    greet: function(){
        
        return 'hello, '+ this.name
    }
}

console.log(person.greet())









