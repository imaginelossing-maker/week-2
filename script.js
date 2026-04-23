//const names = ["mercy", "gift", "emma",["green", "red", "kate",[9,4,0,7]]]
//console.log(names[3][3][2])
//const character = ["w", "y","a", "r",false]
//console.log(character)
//console.log(character.length)
//console.log(character.join())
//const name = "euphemia is a girl"
//console.log(name.split(" "))


//COMBINIG ARRSYS AND LOOPS

// PRINT AN ARRAYS OF NUMBERS FROM 1 TO 50
//let numbers = []
//for(i = 1; i <=50; i++){
 //numbers.unshift(i)
 //}
//console.log(numbers)

//let counter = 1
//do {
  //numbers.push(counter)
  //counter +=1
//} while(counter <= 50)
//console.log(numbers)

//challenge 2

// Create an array of even numbers from 0 to 100
//const evenNumbers = [];

//for (let i = 0; i <= 100; i+=2) {
   
   // evenNumbers.push(i);
 // }


// Print the array
//console.log(evenNumbers);


//const divisibleByfive = [];

//for (let i = 0; i <= 100; i += 5) {
 // divisibleByfive.push(i);
//}

//console.log(divisibleByfive);


//print an array of number from 0 to 100
// if a no is divisible by 3, print "fizz"
//if a no is divisible by 5, print "buzz"
//if a no is divisible by both 5 and 3, print "fizz buzz"


let nums = [];

for (let i = 0; i <= 100; i++) {
  if (i % 3 === 0) {
    nums.push("fizz");
  } else if (i % 5 === 0) {
    nums.push("buzz");
  }
}

console.log(nums);

















9