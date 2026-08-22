const parent = {
  count: 0, 
  increment() {
    this.count++;
  }
};
const child = Object.create(parent);
child.increment();
console.log(child.count);
console.log(parent.count);
console.log(child.hasOwnProperty('count'));
console.log(Object.create(null), {});



/* Object s used to store keyed collections of various data and more complex entities.
 Objects can be created using the object literal syntax, or with the Object() constructor.
 type 1: const user ={};
 we can create an Object using Function constructor, Object.create() method, and class syntax.
 and factory function.

 In Objett we can create properties and methods. Properties are values associated with an object,
 and methods are functions that can be called on an object. We can add nested objects and arrays as properties of an object, and we can also use the this keyword to refer to the current object within a method.
 type 2:
 function User(name, age) {
   this.name = name;
   this.age = age;
   this.greet = function() {
     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
   }
 }
type 3:
class User extends Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
    greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
    type 4:
const user1 = Object.create(null);
Type 5:
funtion createUser(name, age) {
  return {
    name: name,
    age: age,
    greet: function() {
      console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
    };
 */

const user = {
  name: "John",
  age: 30,
    greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

console.log(user);
user.hasCar = true;
user["move lover"] = true;
console.log(user);
delete user.hasCar;
console.log(user);
user.greet();

console.log(user["move lover"]);

function Car(Name, model, year) {
    this.name = Name;
    this.model = model;
    this.year = year;
}

const myCar = new Car("Ford", "Mustang", 2021);
const myCar2 = new Car("BMW", "Mustang", 2021, { color: "green" });
console.log(Car);
console.log(myCar);
console.log(myCar2);

// to check properties is inside or not using in, and ucan access all keys usin for in) loop
console.log("model" in myCar, "cart", "" in myCar);

for(let key in myCar) {
  console.log(key, myCar[key]);
}

// for Object We have static methods like Object.keys(), Object.values(), Object.entries(), Object.assign(), Object.freeze(), Object.seal(), Object.getOwnPropertyDescriptor(), Object.getOwnPropertyNames(), Object.getPrototypeOf(), and more.
    const myCar1 = Object.getOwnPropertyNames(myCar);
console.log( Object.getOwnPropertyNames(myCar), "getOwnPropertyNames() method returns an array of all properties (including non-enumerable properties) found directly in a given object. The order of the properties is the same as that provided by a for...in loop (the difference being that a for-in loop enumerates properties in the prototype chain as well).");
console.log( Object.getOwnPropertyDescriptor(myCar, "name"), "getOwnPropertyDescriptor() method returns a property descriptor for an own property (that is, one directly present on an object and not in the object's prototype chain) of a given object.");
console.log( Object.getPrototypeOf(myCar), "getPrototypeOf() method returns the prototype (i.e. the internal [[Prototype]] property) of the specified object.");
console.log( Object.is(myCar, myCar1), "is() method determines whether two values are the same value.");
console.log( Object.isExtensible(myCar), "isExtensible() method determines if an object is extensible (whether it can have new properties added to it).");
console.log( Object.isFrozen(myCar), "isFrozen() method determines if an object is frozen (that is, if it is not extensible, its properties are non-configurable, and its data properties are non-writable).");
console.log( Object.isSealed(myCar), "isSealed() method determines if an object is sealed (that is, if it is not extensible and its properties are non-configurable).");
console.log( Object.preventExtensions(myCar), "preventExtensions() method prevents new properties from ever being added to an object (i.e. prevents future extensions to the object).");
console.log( Object.seal(myCar), "seal() method seals an object, preventing new properties from being added to it and marking all existing properties as non-configurable. Values of present properties can still be changed as long as they are writable.");
console.log( Object.freeze(myCar), "freeze() method freezes an object. A frozen object can no longer be changed; freezing an object prevents new properties from being added to it, existing properties from being removed, prevents changing the enumerability, configurability, or writability of existing properties, and prevents the values of existing properties from being changed.");
// console.log( Object.assign(myCar, myCar2), "assign() method copies all enumerable own properties from one or more source objects to a target object. It returns the modified target object.");
console.log( Object.entries(myCar), "entries() method returns an array of a given object's own enumerable string-keyed property [key, value] pairs, in the same order as that provided by a for...in loop (the difference being that a for-in loop enumerates properties in the prototype chain as well).");
console.log( Object.values(myCar), "values() method returns an array of a given object's own enumerable property values, in the same order as that provided by a for...in loop (the difference being that a for-in loop enumerates properties in the prototype chain as well).");
console.log( Object.keys(myCar), "keys() method returns an array of a given object's own enumerable property names, iterated in the same order that a normal loop would.");
console.log( Object.fromEntries([["name", "John"], ["age", 30]]), "fromEntries() method transforms a list of key-value pairs into an object.");
console.log( Object.hasOwn(myCar, "name"), "hasOwn() method returns a boolean indicating whether the object has the specified property as its own property (as opposed to inheriting it).");
console.log( Object.getOwnPropertyDescriptors(myCar), "getOwnPropertyDescriptors() method returns all own property descriptors of a given object.");
console.log( Object.getOwnPropertySymbols(myCar), "getOwnPropertySymbols() method returns an array of all symbol properties found directly upon a given object.");
console.log( Object.getOwnPropertyNames(myCar), "getOwnPropertyNames() method returns an array of all properties (including non-enumerable properties) found directly in a given object. The order of the properties is the same as that provided by a for...in loop (the difference being that a for-in loop enumerates properties in the prototype chain as well).");

const student = {
  name: "Rahul",
  age: 22,
  study: "Computer Science",
  subjects: [
    "JavaScript",
    "React",
    "Node.js",
    "WebGL"
  ],
  address: {
    city: "Hyderabad",
    state: "Telangana",
    country: "India",
    pincode: 500001
  },
  parents: {
    mother: "Lakshmi",
    father: "Ramesh",
    email: "parents@example.com",
    mobile: "9876543210",
    greet: function () {
      console.log(`Hello, I am ${this.father}`);
    }
  }
};

// Object Distucturing

const { name, age, study, meal="Vegetarian" } = student;
console.log(name, age, study, meal);

const { subjects, numberOfSubjects = subjects.length } = student;
console.log(subjects, numberOfSubjects);

const{ address: { city, state } } = student;
console.log(city, state);

const { parents: { father } } = student;
console.log(father   );


delete student.address.pincode;
student.address.str = "India";


function createStudent({ name, age, study }) {
  console.log(name, age, study);
}

  console.log(student);

createStudent(student);

console.log(student.isSealed);
console.log(student.isFrozen);
console.log(student.hasOwnProperty("name"));
console.log(Object.isSealed(student));
console.log(Object.isFrozen(student));
console.log(Object.hasOwn(student, "name"));
console.log(Object.getOwnPropertyDescriptor(student, "name"));
console.log(Object.getOwnPropertyDescriptors(student, "name"));
console.log(Object.getOwnPropertyNames(student));
console.log(Object.getOwnPropertySymbols(student));
console.log(Object.getPrototypeOf(student));
console.log(Object.is(student, myCar));
console.log(Object.isExtensible(student));

