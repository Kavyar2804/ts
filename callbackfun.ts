//callback function

//callback function is simply a function that is passed as an argument to another 
//function and is executed after some operation has been completed.

function greetings(name, callback) // name = 'ghgjg callback = somefn
{
    console.log(`Hello ${name}`); //template lierals ${}--->placeholder
    callback();
    console.log('chcjhjglkj');
       
}

function somefn() 
{
console.log("somefn is called");
}

greetings('ghgjg', somefn);