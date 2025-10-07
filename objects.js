//array
var somearray = ['hhjggjkgjk', 23, 23.45, null, undefined, { name: "hgfjfj", age: 23 }];
//object
var perdondetails = {
    name: "hgfjfj",
    age: 23,
    phoneno: [484545454545, 56565656565]
};
//object with type
var perdondetails1 = {
    name: "hgfjfj",
    age: 23,
    phoneno: [484545454545, 56565656565]
};
//accessing object properties with dot notation
console.log(perdondetails.name);
console.log(perdondetails.age);
console.log(perdondetails.phoneno[1]);
//accessing object properties with bracket notation
console.log(perdondetails1["name"]);
// //type inference
// type Person = {
//     name: String,
//     age: Number,
//     phoneno: Array<number>
// }
// let person1 = Person =
// {
// }
