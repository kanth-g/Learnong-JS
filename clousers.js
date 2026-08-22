// Q1
function createAdder(a) {
  return function(b) {
    return function(c) {
      return x + a + b + c;
    };
  };
}

const addFive = createAdder(5);
const addTen = addFive(10);

x = 20;

// console.log(addTen(30));


/* in this file we are going to learn about closures in javascript. A closure is a function that has access to its own scope, the outer function's scope, and the global scope.

understandndable way: A clouser dunction that allows you access a variable of outer function even it's already executed.
it means you accessing that variable referance and it won't collect by garbage collector because it's still being used by inner function.  we care createing bank account related tasks using clousers.
*/

function createBankAccount() {
  let initialBalance = 100;

  return{
    depositAmount: (amount) => {
      console.log(`Current balance: ${initialBalance}`);

      initialBalance += amount;
      console.log(`Deposited: ${amount}. New balance: ${initialBalance}`);
    },
    withdrawAmount: (amount) => {
      if (amount <= initialBalance) {
        initialBalance -= amount;
        console.log(`Withdrew: ${amount}. New balance: ${initialBalance}`);
      }
      else {
        console.log(`Insufficient funds. Current balance: ${initialBalance}`);
      }
    },
    getBalance: () => {
      console.log(`Current balance: ${initialBalance}`);
    }
  };
}

const myAccount = createBankAccount();

myAccount.depositAmount(50); 
myAccount.getBalance();
myAccount.withdrawAmount(100);


/* Usefull/non usefull of clousers
  1 you can keep your data or variable private
  2 you can't polute variables
  3 using private data you can create function factory.
  4 you keep alive your variabs or data in multiple data calls.

  mainlly memory leak
  
  */
