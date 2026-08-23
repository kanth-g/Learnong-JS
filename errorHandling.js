/* in this file we are going to learn Error Handling 
    1. Diffrent type of Errors in JS
        parsing error
        runtime error
    2. Try Catch syntax and flow
    3. Real world use case with try catch
    4. throwing Error
    5. Rethrow error
    6. try catch finally
    7. coustom Error
    8.self assement operator
    
    what is Exception 
        exception is runtime error that will disrupt program excution

 To handle try catch we are used try catch blocks
    try{
    
    } catch {
     
    }

    -If try block got excuted no error in the try blockthe catch block not excuted and it will ignored
    -If we have any try block got any ERROR the try block excutation got suspended and excuation shifted to catch block In the 
        catch block you can find error handling code

*/

try{
    console.log("Try Excutaion Start Here");
    abc;
    console.log("Try Excuation end Here");
} catch(err) {
    console.log("error Occered", err);
    console.log(err.name);
    console.log(err.message)
    console.log(err.stack)
    
}

//throwing error 
function dividedNumbers(a, b) {

    try{
    if(b === 0) {
        const err = new Error("B is not equal to zero")
        // Here Error is Constructor function it has message.stack.name properties.
        // throw keyword will throw the error it will handle by catch block``
        throw err;
    }
    console.log(a/b);
} catch(error) {
    console.log(error);
    
}
}
dividedNumbers(10, 5);
dividedNumbers(10, 0);

// we can re throw the error from catch block that error will handle by sender function and it is recmendable approch

function validataeForm(formData){
try{
    if(!formData.username)throw new Error("user name manditory");
    if(!formData.email.includes('@'))throw new Error("Please eneter valid Email");
    console.log(formData);
    
}catch(err){
    throw err;
    // it will handle by parent function which is sending data and that must be inside try catch block
}
}


try{
    validataeForm({username: "srikanth", email:"sri@gmail.com"});
}catch(error){
    console.log(error.name);
    console.log(error.message);
    console.log(error.stack);    
} finally{
    // it will always run irrspectivie of error or succfully excuted it is used mpostlly clan up section like db connection 
    console.log("Clean up  closing DB connection");
    
}

//Custom Error : it is created using function constructor and it is an OBJ
    function Validateuser() {
        this,name= "vError Name";
        this.message = this.message;
        this.stack = new Error.stack;
    }

    function validateSinorSe(age) {
        try{
            if(age < 60){
                    throw new validateSinorSe("your not an sinor citizon");
                }
                console.log("Yes your sinor citizon");
                }
    catch(err){
        console.log(err);
        
    }
}

//self assesment operator
let x;
let y = 10;
// x ?= 20;
// y ?= 30;
console.log(x);
console.log(y);

