//promise
//is an object that represents the eventual completion (or failure) of an asynchronous operation 
// and its resulting value.
async function execute() {
    console.log('Login');
    let p = new Promise((resolve, reject) => {
        setTimeout(() => {
            //resolve('Navigate to homepage')
            reject('Display Error');
        }, 2000);
    });
    await p.then((msg) => { console.log(msg); }).catch((msg) => { console.log(msg); });
    console.log('Logout');
}
execute();
