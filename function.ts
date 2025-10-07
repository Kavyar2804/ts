//standard functions

function add(a:number, b:number)
{
console.log(a+b);

}
add(2,3)

//arrow function
//()=>{}   syntax

let prod =(a,b)=>{return a*b}

let res = prod(2,3)
console.log(res);

//function expression

// let sum = function (a:number, b:number)
// {
// console.log(a+b);

// }

// sum(5,10)

//immediately invoked function  ()() iif
//(function(){})();

(function sub(a:number, b:number)
{
    console.log("subraction" + " " + (a-b));
   
    
})(10,5)




