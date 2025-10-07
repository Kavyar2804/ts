//standard functions
function add(a, b) {
    console.log(a + b);
}
add(2, 3);
//arrow function
//()=>{}   syntax
var prod = function (a, b) { return a * b; };
var res = prod(2, 3);
console.log(res);
//function expression
// let sum = function (a:number, b:number)
// {
// console.log(a+b);
// }
// sum(5,10)
//immediately invoked function  ()() iif
//(function(){})();
(function sub(a, b) {
    console.log("result" + (a - b));
})(10, 5);
