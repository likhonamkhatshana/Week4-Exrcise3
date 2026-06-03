// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  let localCount = 10;

  console.log("Inside demonstrateLocalScope()");
  console.log("Local Count:", localCount);
  console.log("Global Count:", globalCount);
}
demonstrateLocalScope();

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  let localCount = 20;
  globalCount++;
  localCount++;

  console.log("Inside modifyVariables()");
  console.log("Modified Local Count:", localCount);
  console.log("Modified Global Count:", globalCount);
}
modifyVariables();

// TODO: Create a Student constructor function
function student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;

  this.introduce = function () {
    console.log(
      `Hello, my name is ${this.name}. I am ${this.age} years old and I study ${this.course}.`,
    );
  };
}

// TODO: Create several student instance
let student1 = new student("Likona", 21, "Web development");
let student2 = new student("Linathi", 23, "Data Science");
let student3 = new student("Lindokuhle", 22, "Cybersecurity");

student1.introduce();
student2.introduce();
student3.introduce();

// TODO: Create an object literal with nested properties
let school = {
  name: "Life Choices Academy",
  address: {
    street: "Imam Haron road, Lansdown",
    city: "Cape Town, Claremont",
  },
  courses: {
    Webdevelopment: true,
    DataScience: true,
    Cybersecurity: true,
  },
};
console.log("School information");
console.log("Street:", school.address.street);
console.log("City:", school.address.city);
console.log("Offers Web Development:", school.courses.Webdevelopment);

//Checking Final Global Variable
console.log("Final global count:", globalCount);
