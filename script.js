//let nums = [];

//for (let i = 0; i <= 100; i++) {
  //if (i % 3 === 0 && i % 5 === 0) {
    //nums.push("fizzbuzz");
  //} else if (i % 3 === 0) {
    //nums.push("fizz");
  //} else if (i % 5 === 0) {
   // nums.push("buzz");
  //} else {
   // nums.push(i);
 // }
//}

//console.log(nums);


//let person = {
 // name: "Ada",
  //age: 26,
  //country: "Nigeria",
  
  // ✅ Add a method
  //greet: function() {
    //console.log("Hello, my name is " + person.name);
  //}
//};

// Call the method
//person.greet();
//console.log(person.name)
//console.log(person.age)

// let number = 25.76894
// console.log(number)
// console.log(typeof number)
// console.log(number.toFixed(2))
// console.log(Math.sqrt(25))
// console.log(Math.ceil(number))
// console.log(Math.floor(number))
// console.log(Math.round(number))
// console.log(Math.ceil(number))
// console.log(Math.random(number))


// a function that can return a randorm character in your name

function myame(){
  let name = prompt("please enter your name")
  isvalid = !!name
  if(isvalid) {
    let nameLenght = name.length
    let randomIndex = Math.floor(Math.random()*nameLenght)
    console.log(name)
  }else {
    console.log("please enter a valid name first")
  }
}
myame()
