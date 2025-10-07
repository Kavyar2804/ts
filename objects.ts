
//array
let somearray = ['hhjggjkgjk',23, 23.45, null, undefined, {name: "hgfjfj", age: 23}]

//object

let perdondetails = {
        name: "hgfjfj",
        age: 23,
        phoneno:[484545454545,56565656565]
}

//object with type
let perdondetails1 : {name: String, age: Number, phoneno: Array<number>} =
{
        name: "hgfjfj",
        age: 23,
        phoneno:[484545454545,56565656565]
}







//accessing object properties with dot notation
console.log(perdondetails.name);
console.log(perdondetails.age);
console.log(perdondetails.phoneno[1]);

//accessing object properties with bracket notation
console.log(perdondetails1["name"]);


//type  explicitly
type person = {
    name: String,
    age: Number,
    phoneno: Array<number>
}

let person1 : person =
{
    name: 'fcjnjjkbj',
    age: 56,
    phoneno: [545454545,88778778]
}

let person2 : person =
{
    name: 'jhkjhj',
    age: 23,
    phoneno: [484545454545,56565656565]
}