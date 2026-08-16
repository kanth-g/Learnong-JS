// creating a promise

let promise = new Promise((resolve, reject) => {
    resolve("Promise resolved successfully");
    reject("Promise rejected");
    resolve("Promise resolved successfully again");
    reject("Promise rejected again");
} )

console.log(promise);

/*  
    Promise states
    1. pending : it will be show when promise is created and not yet resolved or rejected
    2. fulfilled: it will be show once the promise is resolved successfully
    3. rejected: it will be show once the promise is rejected

    Promise methods
    1. .then() it is used to handle the resolved state of a promise. It takes two arguments: a callback function to handle the resolved value and an optional callback function to handle any errors that may occur.
    2. .catch() it is used to handle the rejected state of a promise.
    3. .finally() it is used to execute code regardless of whether the promise is resolved or rejected.

    .then() Rules
    1. method is used to handle the resolved state of a promise. It takes two arguments: a callback function to handle the resolved value and an optional callback function to handle any errors that may occur.
    2. It could return a synchronous value or a promise.
    3.it can handle  errors that may occur during the execution of the promise.
    4. calling .then() handler multiple times on the same promise is not promise chaining.
    5. Chining:;/ chaining is the process of calling multiple .then() methods on a promise, where each .then() method returns a new promise that can be used to handle the next step in the chain.
*/

let promise2 = new Promise(( resolve, reject) => {
        const User =  {
            name: "John",
            age: 30,
            city: "New York"    
        }
        resolve(User);
        // reject("Promise rejected");
})

promise2.then((response) => {
    console.log(response);
    return new Promise((resolve, reject) =>{
        resolve(response.name + " is from Hyderabad");
    });
}).then((response2) => {
    console.log(response2);
})
.catch((error) => {
    console.log(error);
    throw new Error("Error occurred in promise2 throwing error from catch block");
})
.then((response3) => {
    console.log(response3);
})
.catch((error) => {
    console.log(`Error: ${error}`);
})
.finally(() => {
    console.log("Promise execution completed");
})


// without promise chaining
const promise3 = new Promise((resolve, reject) => {
    resolve(10);
})
promise3.then((res) => {
    console.log(++res);
    return ++res;
})

promise3.then((res) => {
  console.log(res + 10);
  
     return res + 10;
})

promise3.then((res) => {
    console.log(res + 20);
    return res + 20;
})


//  promise chaining
const promise4 = new Promise((resolve, reject) => {
    resolve(10);
})
.then((res) => {
    console.log(++res);
    return ++res;
})

.then((res) => {
  console.log(res + 10);
  
     return res + 10;
})

.then((res) => {
    console.log(res + 20);
    return res + 20;
})




//Handle multiple promises

/* 1. .all() method is used to handle multiple promises simultaneously. It takes an array of promises as an argument and returns a new promise that resolves when all the promises in the array have resolved, or rejects if any of the promises in the array reject.

2. .any() method is used to handle multiple promises simultaneously. It takes an array of promises as an argument and returns a new promise that resolves as soon as any of the promises in the array resolve, with the value from that promise. If all the promises in the array reject, it returns a new promise that rejects with an AggregateError containing all the rejection reasons.


3. .allSettled() method is used to handle multiple promises simultaneously. It takes an array of promises as an argument and returns a new promise that resolves when all the promises in the array have settled (either resolved or rejected), and provides an array of objects that describe the outcome of each promise.

4. .race() method is used to handle multiple promises simultaneously. It takes an array of promises as an argument and returns a new promise that resolves or rejects as soon as one of the promises in the array resolves or rejects, with the value or reason from that promise.

*/

function getPromise(apiURL) {
    return new Promise((resolve, reject) => {
        fetch(apiURL)
        .then((response) => {
            resolve(response.json());
        })
        // TODO: this error is not excuted when URL is wrong, we should know why it's not excuted
        .catch((error) => {
            console.log(error, "123313213");
            reject(error);
        })
    })

}

const KAKUNA_API = "https://pokeapi.co/api/v2/pokemon/kakuna";
const BULBASAUR_API = "https://pokeapi.co/api/v2/pokemon/bulbasaur";
const RATICATE_API = "https://pokeapi.co/api/v2/pokemon/raticate";

const kakuna_promise = getPromise(KAKUNA_API);
const bulbasaur_promise = getPromise(BULBASAUR_API);
const raticate_promise = getPromise(RATICATE_API);

Promise.all([kakuna_promise, bulbasaur_promise, raticate_promise])
.then((responses) => {
    console.log('From all: ' , responses);
})
.catch((error) => {
    console.log(error, "From all catch block");
})


Promise.any([kakuna_promise, bulbasaur_promise, raticate_promise])
.then((responses) => {
    console.log('From any: ' , responses);
})
.catch((error) => {
    console.log(error, "From any catch block");
})

/* 
    Allsettled() method is used to handle multiple promises simultaneously. It takes an array of promises as an argument and returns a new promise that resolves when all the promises in the array have settled (either resolved or rejected), and provides an array of objects that describe the outcome of each promise.

    it has statuses like fullfield, rejected, 
*/
Promise.allSettled([kakuna_promise, bulbasaur_promise, raticate_promise])
.then((responses) => {
    console.log('From allSettled: ' , responses);
})
.catch((error) => {
    console.log(error, "From allSettled catch block");
})


Promise.race([kakuna_promise, bulbasaur_promise, raticate_promise])
.then((response) => {
    console.log('from race:', response);
})
.catch((error) => {
    console.log("catch from race", error);
})