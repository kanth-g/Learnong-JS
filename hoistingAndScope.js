/* in this  file we are going to learn what is Hoisting and scope chain */

//variable Hoisting
console.log("srikanth", lastName);
var lastName = 'gandasiri'
console.log("srikanth22", lastName);

// if you un comment it you will get error like before initilazatoin
// console.log(name);
let name ="Hellowowlrd";
console.log(name);


// const srik ;   //if you un comment it you will get like missing initilaztion Uncaught SyntaxError: Missing initializer in const declaration
const srik = "Gandasiri879879 ";
// srik = "gandasiri213"; // if uncomment it you will get error TypeError: Assignment to constant variable.
console.log(srik);


/* TDZ is an area you can not access variable untle it is you create or inilaization
    The Temparal dead zone is start from code block start and it will end the variable or function got initialzation

*/

{//TDZ Start from here
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
        // console.log(name); // If you want see error beforinitialzation
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    console.log("sr");
    
    let name = 'srikanth';//TDZ ended Here
    

}

// Function Hoisting 

callLastName();

function callLastName(){
    console.log("Gandasiri ");
    callFirsName();
    // callMiddleName();// u will console error
}

let callMiddleName  = function(){
    return console.log("Gandasiri Gopal");    
}

function callFirsName(){
    console.log("Srikanth");
    // callMiddleName();
}




// scope chainoing