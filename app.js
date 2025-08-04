// ----------------------------------------------------------------section1-------------------------------------------------------------
// document.write(`<h1 style = "color: blue;
// font-size: 80px;
// font-weight: bold;
// text-align: center;
// font-family: Arial">Elzero</h1>`)

// console.log("%cElzero %cweb %cschool", "color: blue", "font-size: bold; color:green", " background-color:blue; color: white");

// console.group("Group1");
// console.log("1");
// console.log("2");
// console.log("3");
// console.group("Group2");
// console.log("1");
// console.log("2");
// console.log("3");
// console.group("Group3");
// console.log("1");
// console.log("2");
// console.log("3");
// console.groupEnd();
// console.groupEnd();
// console.groupEnd();
// console.group("Group4");
// console.log("1");
// console.log("2");
// console.log("3");
// console.groupEnd();

// console.table(["Ali", "Ahmed", "Naser", "Abdou"]);


// // console.log("Iam In Console");
// /*  document.write("Iam In Page");*/

// ----------------------------------------------------------------section2-------------------------------------------------------------

// Add Variables Here

// var numberOne = 10;
// var numberTwo = 20;

// // Ouput
// console.log(numberOne + numberTwo.toString()); // Normal Concatenate => 1020
// console.log(typeof(numberOne+numberTwo.toString())); // Normal Concatenate => String
// console.log(`${numberOne}${numberTwo}`); // Template Literals Way => 1020
// console.log(`${typeof(numberOne+numberTwo.toString())}`); // Template Literals Way => String

// console.log(numberTwo+"\n"+numberOne);
// /*
//   Normal Concatenate
//   20
//   10
// */

// console.log(`${numberTwo} \n${numberOne}`);
// /*
//   Template Literals Way
//   20
//   10
// */

// console.log(elzero.innerHTML); // object
// console.log(typeof elzero); // object

// console.log(`\`I'm In\\ Love\\""""" ''' ++ With ++ """"" "JavaScript"\``);


// let a = 21;
// let b = 20;

// console.log(a+"_"+(b + a.toString()+"_").repeat(3)+"_"+b ); // _21_2021_2021_2021_20_



// ----------------------------------------------------------------section3-------------------------------------------------------------


// Replace ? With Arithmetic Operators

// console.log(10 * 20 + 15 % 3 + 190 + 10 - 400); // 0

// let num = 3;

// // Solution One
// console.log(num+=num); // 6

// // Solution Two
// console.log(num + num); // 6

// // Soultion Three
// console.log(num * (true + true)); // 6

// // Soultion Four
// console.log(num * num - num); // 6

// // Solution Five
// console.log(num ** num / num - num); // 6

// // Solution Six
// console.log((num / num )+num + (true + true)); // 6

// let num = "10";

// // Solution One
// console.log(+num + +num); // 20

// // Solution Two
// console.log(+num * (true + true)); // 20

// // Solution Three
// console.log(  (+num * +num)  / (+num / (true + true))); // 20

// // Solution Four
// console.log(num.length * +num); // 20


// let points = 10;

// Write Your Code Here

// console.log(++points +true +true ); // 13

// Write Your Code Here

// console.log(--points - true); // 8;


// ----------------------------------------------------------------section3-------------------------------------------------------------


// // Examples
// console.log(100_000); // 100000
// console.log(100000); // 100000
// console.log(5e4 + 5e4); // 100000

// // Your Solutions
// console.log(1000* 100); // 100000
// console.log(5000 * 20); // 100000
// console.log(10_000_0); // 100000
// console.log(1e5); // 100000
// console.log(2000 * 50); // 100000
// console.log(5e3 * 20); // 100000
// console.log(80000 + 20000); // 100000
// console.log(8e4 + 2e4); // 100000
// console.log(90000 + 10000); // 100000
// console.log(99999 + 1); // 100000

// console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991

// console.log(Number.MAX_SAFE_INTEGER.toString().length); // 16

// let myVar = "100.56789 Views";

// console.log(parseInt(myVar)); // 100
// console.log(parseFloat(myVar).toFixed(2)); // 100.57

// let num = 10;

// console.log(Number.isInteger(num) + Number.isInteger(num)); // 2

// let flt = 10.4;

// console.log(flt.toFixed()); // 10
// console.log(parseInt(flt)); // 10
// console.log(Math.round(flt)); // 10
// console.log(Math.floor(flt)); // 10
// console.log(Math.trunc(flt)); // 10

// console.log(Math.round(Math.random()*4)); // 0 || 1 || 2 || 3 || 4


// ----------------------------------------------------------------section4-------------------------------------------------------------

// let userName = "Elzero";

// console.log(userName[0].toLowerCase()); // e
// console.log(userName.charAt(0).toLocaleLowerCase()); // e
// console.log(userName.slice(0,1).toLowerCase()); // e
// console.log(userName.substring(0,1).toLowerCase()); // e
// console.log(userName.split("l")[0].toLowerCase()); // e
// console.log(userName.substr(0,1).repeat(3).toLowerCase()); // eee


// let word = "Elzero";
// let letterZ = "z";
// let letterE = "e";
// let letterO = "O";

// console.log(word.includes(letterZ)); // True
// console.log(word.startsWith(letterE.toUpperCase())); // True
// console.log(word.endsWith(letterO.toLowerCase())); // True



// ----------------------------------------------------------------section5-------------------------------------------------------------

// console.log(100 == "100"); // true
// console.log(100 < 1000); // true
// console.log(110 + 100 > 10 * 20); // true
// console.log(-10 == "-10"); // true
// console.log(+ -50 < - +"-40"); // true
// console.log(- 10 > - -"-40"); // true
// console.log(+ "10" > - 10); // true
// console.log(- 20 < false); // true

// let num1 = 10;
// let num2 = 20;

// console.log(num1 < num2); // true
// console.log(num2 > num1); // true
// console.log(num1 <= num2); // true
// console.log(num2 >= num1); // true
// console.log(num2 !== num1 ); // true
// console.log(num2 < num1 == false); // true



// let a = 20;
// let b = 30;
// let c = 10;

// console.log(a < b && a < c || a < b); // true
// console.log(a + b > a + c); // true
// console.log(!(a > b) && !(a > b) && +(a > c) && !(a < c)); // true


//---------------------------------------------------------section6-------------------------------------------------

// // Test Case 1
// let num = 9; // "009"

// // Test Case 2
// let num2 = 20; // "020"

// // Test Case 3
// let num3 = 110; // "110"

// if (num < 10) {

//     console.log(`00${num}`);


// }
// if (10 < num2 < 100) {

//     console.log(`0${num2}`);

// }
// if (num3 >= 100) {

//     console.log(`${num3}`);

// }


// let num1 = 9;
// let str = "9";
// let str2 = "20";

// if (num1 == str) {
//     console.log("{num1} Is The Same Value As {str}");
// }

// if (num1 == str && num1 !== str) {
//     console.log("{num1} Is The Same Value As {str} But Not The Same Type");
// }

// if (num1 !== str2) {
//     console.log("{num1} Is Not The Same Value Or The Same Type As {str2}");
// }

// if (str != str2 && typeof(str) === typeof(str2)) {
//     console.log("{str} Is The Same Type As {str2} But Not The Same Value");
// }

// Output
/*
"{num1} Is The Same Value As {str}"
"{num1} Is The Same Value As {str} But Not The Same Type"
"{num1} Is Not The Same Value Or The Same Type As {str2}"
"{str} Is The Same Type As {str2} But Not The Same Value" */


/* let num1 = 10;
let num2 = 30;
let num3 = "30";

if (num3 > num1 && typeof (num3) != typeof (num2)) {
    console.log("30 Is Larger Than 10 And Type string Not The Same Type As number");
}

if (num3 > num1 && num3 == num2) {
    console.log("30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number");
}

if (num3 !== num1 && typeof (num3) != typeof (num2)) {
    console.log("{num3} Value And Type Is Not The Same As {num1} And Type Is Not The Same As {num2}");
}

// Needed Output
"30 Is Larger Than 10 And Type string Not The Same Type As number"
"30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number"
"{num3} Value And Type Is Not The Same As {num1} And Type Is Not The Same As {num2}" */

// Edit What You Want Here

/*let num1 = 10;
let num2 = 1;
let num3 = 10;
let num4 = 40;


  Do Not Edit Below This Line
  Needed Output
  True 7 Times


// Condition 1

if (num1 > num2) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 2

if (num1 > num2 && num1 < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 3

if (num1 > num2 && num1 === num3) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 4

if ((num1 + num2) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 5

if ((num1 + num3) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 6

if ((num1 + num2 + num3) < num4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 7

if (num4 - (num1 + num3) + num2 === 21) {
  console.log("True");
} else {
  console.log("False");
}*/

//---------------------------------------------------------section7-------------------------------------------------


/*
let day = "   monday  ";
day = day.trim();
day = day[0].toUpperCase() + day.slice(1);
console.log(day);
// // You Need To Remove Spaces And Make First Letter Capital => Friday

switch (day) {
    case day = "Friday":
    case day = "Saturday":
    case day = "Sunday":
        console.log("No Appointments Available");
        break;
    case day = "Monday":
    case day = "Thursday":
        console.log("From 10:00 AM To 5:00 PM");
        break;
    case day = "Tuesday":
        console.log("From 10:00 AM To 6:00 PM");
        break;

    case day = "Wednesday":

        console.log("From 10:00 AM To 7:00 PM");
        break;

    default: console.log("Its Not A Valid Day");
        break;
}

// let day = "Friday";
// let day = "Saturday";
// let day = "Sunday";
// // Output => "No Appointments Available"

// let day = "Monday";
// let day = "Thursday";
// // Output => "From 10:00 AM To 5:00 PM"

// let day = "Tuesday";
// // Output => "From 10:00 AM To 6:00 PM"

// let day = "Wednesday";
// // Output => "From 10:00 AM To 7:00 PM"

// let day = "World";
// // Output => "Its Not A Valid Day" */

//---------------------------------------------------------section8-------------------------------------------------

/* let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
let num = 3;

myFriends.pop()

// Method 1
console.log(myFriends.slice((num - num), num)); // ["Ahmed", "Elham", "Osama"];

// Method 2
console.log(myFriends); // ["Ahmed", "Elham", "Osama"]; */
/*
let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// Write Your Code Here
friends.pop();
friends.shift(),
console.log(friends); // ["Eman", "Osama"] */

/* let arrOne = ["C", "D", "X"];
let arrTwo = ["A", "B", "Z"];
let finalArr = [];

// Write One Single Line Of Code

// finalArr.push(arrTwo.reverse().join("\",\""), arrOne.reverse().join("\",\""))

finalArr = finalArr.concat(arrOne, arrTwo).reverse();

console.log(finalArr); // ["Z", "X", "D", "C", "B", "A"] */

/* let website = "Go";

let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];

console.log(words[website.length][0].slice(website.length).toUpperCase()); // ZERO */

/* let needle = "JS";

let haystack = ["PHP", "JS", "Python"];

// Write 3 Solutions

if (haystack.includes(needle)) {
  console.log("Found");
}
if (haystack.some(function (el) {
  if (el === needle) {

    console.log("Found");
  }
})) { }

if (haystack.some(el => el === needle)) {
  console.log("Found");

}

if (haystack.indexOf(needle) !== -1) {
  console.log("Found");
} */

/* let arr1 = ["A", "C", "X"];
let arr2 = ["D", "E", "F", "Y"];
let allArrs = [];

// Your Code Here
allArrs = allArrs.concat(arr1, arr2).sort().slice(arr2.length).join("").toLowerCase();
console.log(allArrs); // fxy */


//---------------------------------------------------------section9-------------------------------------------------


/* let start = 10;
let end = 100;
let exclude = 40;

// Output

for (let i = start; i <= end; i += start) {

  if (i === exclude) {
    continue
  } else {
    console.log(i);
  }

}

10
20
30
50
60
70
80
90
100 */

/* let start = 10;
let end = 0;
let stop = 3;

for (let i = start ; i >= stop; i--) {

  if (i === start) {
    console.log(i);
  }else{
    console.log(`${end}${i}`);
  }


}

// Output
// 10
// 09
// 08
// 07
// 06
// 05
// 04
// 03 */

/* let start = 1;
let end = 6;
let breaker = 2;

for (let i = start; i <= end; i++) {

  console.log(i);
  for (let j = breaker; j <= breaker + breaker; j += breaker) {
    console.log(`--${j}`);
  }
}

// Output
// 1
// -- 2
// -- 4
// 2
// -- 2
// -- 4
// 3
// -- 2
// -- 4
// 4
// -- 2
// -- 4
// 5
// -- 2
// -- 4
// 6
// -- 2
// -- 4 */

/* let index = 10;
let jump = 2;

for (; ;) {
  // Write Your Code Here

  console.log(index);


  index -= jump

  if (index < jump + jump) {

    break

  }

}

// Output
// 10
// 8
// 6
// 4 */

/* let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";

for (let i = friends.length - friends.length; i < friends.length; i++) {

  if (friends[i][i] === letter.toUpperCase()) {
    continue
  }else{
    console.log(`${i} => ${friends[i]}`);

  }

}

// Output
"1 => Sayed"
"2 => Eman"
"3 => Mahmoud"
"4 => Osama"
"5 => Sameh" */



/*
let start = 0;

let swappedName = "elZerO";

// Output

let swapped = [];

for (let i = start; i < swappedName.length; i++) {

  swappedName[i] === swappedName[i].toLowerCase() ? swapped.push(swappedName[i].toUpperCase()) :  swapped.push(swappedName[i].toLowerCase());

}

"ELzERo"

console.log(swapped.join("")); */

/*
let start = 0;
let mix = [1, 2, 3, "A", "B", "C", 4];

let last = mix.pop()

for (let i = mix[+true] ; i <= last; i++) {

  if (!isNaN(i) ) {
    console.log(i);
  } else {
    continue
  }

}

// Output
2
3
4
 */

//---------------------------------------------------------section10-----------------------------------------------------------

/*
let friends = ["Ahmed", "Sayed", "Ali", 1, 2, "Mahmoud", "Amany"];
let index = 0;
let counter = 0;

while (index < friends.length ) {

  if (isNaN(friends[index]) && friends[index][true-true] !="A") {
    counter++
    console.log(`${counter} => ${friends[index]}`);
  }

  index++
}

// Output
"1 => Sayed"
"2 => Mahmoud" */


// challeng 1


/* let mixed = ["Ali", 3, "Zaki", "Lina", 7, 9, "Hani", "Sara"];
let index = true - true;
let counter = true - true;

while (index < mixed.length) {

  if (isNaN(mixed[index])) {
    counter++
    console.log(`${counter} => ${mixed[index]}`);
  }
  index++


}

/// Output should be:
/// 1 => Ali
/// 2 => Zaki
/// 3 => Lina
/// 4 => Hani
/// 5 => Sara

// ✳️ Your goal:
// - Print only names (ignore numbers)
// - Use a `while` loop
// - No digits allowed */

// challeng 2


/* let friends = ["Amal", "Sayed", "Mona", "Mahmoud", "Ali", "Maha"];
let index = true - true;


while (index < friends.length) {

  if (friends[index][true - true] != "M") {
    console.log(friends[index]);
  } else { break };
  index++
}

/// Output:
/// Amal
/// Sayed
/// ❌ Stop at first name that starts with "M"

/// ✳️ Rules:
/// - Stop the loop as soon as you find a name starting with "M"
/// - Use a `while` loop
/// - No digits, no `for`, no slicing */

// challeng 3



/*
let items = ["Book1", "Pen", "3Bag", "Cup", "Plate", "6Phone"];
let index = true - true;


while (index < items.length) {
  let nested = true - true;
  let havedig = false
  while (nested < items[index].length) {

    if (!isNaN(items[index][nested])) {
      havedig = true
      break
    }
    nested++
  }

  if (!havedig) {
    console.log(items[index]);
  }

  index++
}

/// Output:
/// Cup
/// Plate
/// 6Phone

// ✳️ Rules:
// - Skip all elements that contain any digit
// - Use a `while` loop
// - Avoid using literal numbers
// - No `map`, `filter`, etc. */


// challeng 4


/* let names = ["Sara", "Ali", "Omar", "Lina"];
let i = names.length - true ;

while (i >= true- true) {

  console.log(names[i]);


  i--
}

/// Output:
/// Lina
/// Omar
/// Ali
/// Sara

// ✳️ Rules:
// - Reverse print the names using only `while`
// - No digits, no numbers
// - No built-in reverse method */


//---------------------------------------------------------section11-----------------------------------------------------------

/*
function sayHello(theName, theGender) {
  // Your Code Here

  switch (theGender) {
    case "Male":
      console.log(
        `hello Mr ${theName}`);
      break;
    case "Female":
      console.log(
        `hello Miss ${theName}`);
      break;
    default: console.log(
      `hello ${theName}`);
      break;
  }
}

// Needed Output
sayHello("Osama", "Male"); // "Hello Mr Osama"
sayHello("Eman", "Female"); // "Hello Miss Eman"
sayHello("Sameh"); // "Hello Sameh"
 */


/* function calculate(firstNum, secondNum, operation) {
  // Your Code Here
  if (firstNum === undefined || secondNum === undefined) {
    console.log("Number not found");
  }
  else if (operation === 'add') {
    console.log(firstNum + secondNum);
  }
  else if (operation === 'subtract') {
    console.log(firstNum - secondNum);
  }
  else if (operation === 'multiply') {
    console.log(firstNum * secondNum);
  }else{
    console.log(firstNum + secondNum);
  }
  }


// Needed Output
calculate(20); // Second Number Not Found
calculate(20, 30); // 50
calculate(20, 30, 'add'); // 50
calculate(20, 30, 'subtract'); // -10
calculate(20, 30, 'multiply'); // 600 */




/* function ageInTime(theAge) {
  // Your Code Here
  if (theAge > 100 || theAge < 10) {
    return "Age out of the range"
  } else {
    return `${theAge * 525960} minute
${theAge * 8766} hour,
${theAge * 365} day ,
${theAge * 52} week,
${theAge * 12} month`
  }

}

// Needed Output
console.log(ageInTime(110)); // Age Out Of Range
console.log(ageInTime(22)); // Months Example => 456 Months */


/* function checkStatus(a, b, c) {
  // Your Code Here
  let theString = "";
  let theNumber = 0;
  let theBoolien = true;
  let arr = [a, b, c];
  // let i = true - true;

  for (let i = 0; i < arr.length; i++) {
    if (typeof theString === typeof arr[i]) {
      theString = arr[i]
    } if (typeof theNumber === typeof arr[i]) {
      theNumber = arr[i]
    } if (typeof theBoolien === typeof arr[i]) {
      theBoolien = arr[i]
    }
  }
  return theBoolien ? `hello ${theString}, your age is ${theNumber}, let's work` : `hello ${theString}, your age is ${theNumber}, sorry no work for you`;

}

// Needed Output
console.log(checkStatus("Osama", 38, true));// "Hello Osama, Your Age Is 38, You Are Available For Hire"
console.log(checkStatus(38, "Osama", true));// "Hello Osama, Your Age Is 38, You Are Available For Hire"
console.log(checkStatus(true, 38, "Osama"));// "Hello Osama, Your Age Is 38, You Are Available For Hire"
console.log(checkStatus(false, "Osama", 38)); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire" */


/* function createSelectBox(startYear, endYear) {
  // Your Code Here
  document.write(" <select>")
  for (let i = startYear; i <= endYear; i++) {

    document.write(` <option> ${i} </option>`);

  }
  document.write(" <select>");
}
createSelectBox(2000, 2021); */


/* function multiply(...params) {

  let zero = 1;

  for (let i = 0; i < params.length; i++) {
    if (typeof params[i] === "string") {
      continue
    } else {
      zero *= Math.floor(params[i]);
    }

  }

  return zero;

}

console.log(multiply(10, 20)); // 200
console.log(multiply("A", 10, 30)); // 300
console.log(multiply(100.5, 10, "B")); // 1000 */



//---------------------------------------------------------section12-----------------------------------------------------------

/* function getDetails(zName, zAge, zCountry) {
  function namePattern(zName) {
    // Write Your Code Here
    let zNAmeArr = zName.split(" ");
    let finalZname = zNAmeArr[1][0].toUpperCase("");
    return `hello ${zNAmeArr[0]} ${finalZname}. `;
    // Osama Mohamed => Osama M.
    // Ahmed ali => Ahmed A.
  }
  function ageWithMessage(zAge) {
    // Write Your Code Here
    let age = parseInt(zAge);

    // 38 Is My Age => Your Age Is 38
    // 32 Is The Age => Your Age Is 32
    return `your age is  ${age}, `
  }
  function countryTwoLetters(zCountry) {
    // Write Your Code Here
    let country = zCountry.slice(0, 2).toUpperCase("");

    return ` you live in ${country}, `
    // Egypt => You Live In EG
    // Syria => You Live In SY
  }

  function fullDetails() {

    // Write Your Code Here
   return namePattern(zName) + ageWithMessage(zAge) + countryTwoLetters(zCountry)
  }

  return fullDetails(); // Do Not Edit This
}
console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
// Hello Osama M., Your Age Is 38, You Live In EG

console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));
// Hello Ahmed A., Your Age Is 32, You Live In SY */


/* let itsMe = () => `Iam A Normal Function`;


console.log(itsMe()); // Iam A Normal Function



let urlCreate = (protocol, web, tld) =>  `${protocol}://www.${web}.${tld}`;


console.log(urlCreate("https", "elzero", "org")); // https://www.elzero.org */


/* let checker = (zName) => {
  return function (status) {
    return function (salary) {
      return status === "Available" ? `${zName}, My Salary Is ${salary}` : `Iam Not Avaialble`;
    };
  };
}

console.log(checker("Osama")("Available")(4000)); // Osama, My Salary Is 4000
console.log(checker("Ahmed")("Not Available")()); // Iam Not Avaialble */


/* function specialMix(...data) {
  // Your Code Here
  let result = 0;
  for (let i = 0; i < data.length; i++) {
    if (typeof data[i] === "number") {
      result += data[i];
    } else if (typeof data[i] === "string") {
      if (!isNaN(parseInt(data[i]))) {
        result += parseInt(data[i])
      } else {
        continue
      }
    }
  } if (result === 0) {
    result = "All Is Strings"
  }
  return result
}

console.log(specialMix(10, 20, 30)); // 60
console.log(specialMix("10Test", "Testing", "20Cool")); // 30
console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
console.log(specialMix("Test", "Cool", "Test")); // All Is Strings */



//---------------------------------------------------------section13-----------------------------------------------------------


/*
let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

let finel = mix.map(function (el) {
  return isNaN(el) ? el : "";
}).reduce(function (acc, curr) {
  return acc + curr
})

console.log(finel);
// Elzero
 */

/* let myString = "EElllzzzzzzzeroo";

let finelString = myString.split("").filter(function (el, i , arr) {

  return arr.indexOf(el) === i;

}).join("")

console.log(finelString);

// Elzero   */

/* let mixed = ["hi", 123, true, "bye", false, 456];

let finel = mixed.filter(function (el, i) {

  return typeof el === "string";

})

console.log(finel); */


/* let words = ["one", "two", "three", "four", "five", "six"];

let filtered = words.filter(function (el, i) {
  return i % 2 === 0
});

console.log(filtered); // ["one", "three", "five"] */


/* let str = "eMoTiOnAl";

let vowelsAtEven = str.split("").filter(function (el, i) {

  return i % 2 === 0 && "aeiouAEIOU".includes(el)

})

console.log(vowelsAtEven); // ["e", "o", "A"] */


/* let nums = [10, 0, 3, 5, 7, 1];

let result = nums.filter(function(el, i) {

  return el > i

});

console.log(result); // [10, 3, 5, 7] */

/*
let str = "aabbccddeefgg";

let removed = str.split("").filter(function (el, i, arr) {

  return arr.indexOf(el) === i

})
console.log(removed); */

/*
let str = "aabbbbbbbbbbbbcccccccccccdddddddddddddddeeeeeefgg";
let chars = str.split("");

let uniqueRun = chars.filter(function (el, i) {

  return el !== chars[i - 1];

});

console.log(uniqueRun.join("")); // "abcdefg"
 */


/* let data = "5a1c5b2c3d4e5f6";

let result = data.split("").filter(function (el, i) {

  return typeof parseInt(el) === "number" && i % 2 === 0

})

console.log(result); // [] */

/* let test = ["one", "hi", "cat", "abcd", "hello", "go"];

let result = test.filter(function(el, i) {
  // your condition
  return i % el.length === 0

});

console.log(result); */


/* let myArray = ["E", "l", "z", ["e", "r"], "o"];
let last = [];

let finel = myArray.filter(function (el, i) {

  if (typeof el === "string") {
    return true
  }
  if (typeof el === "object") {
    return el.join("");
  }

  // if (Array.isArray(el)) {
  //   last.push(el.join(""))
  // }else{
  //   last.push(el);
  // }

}).join("");
// console.log(last.join(""));
console.log(finel);

// Elzero */

/* let myArray = ["E", "l", "z", ["e", "r"], "o"];

let finel = myArray.reduce(function (acc , curr) {
  if (typeof curr === "string") {
    return acc + curr
  }else if (typeof curr === "object") {
    return acc + curr.join("")
  }

})

console.log(finel);
// Elzero */


/* let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

let finel = numsAndStrings.filter(function (el) {
  return !isNaN(el)
}).map(function (el) {
  return -el
})

console.log(finel);


// [-1, -10, 10, 20, -5, -3]
 */


/* let nums = [2, 12, 11, 5, 10, 1, 99];

let final = nums.reduce(function (acc, curr) {
  if (curr % 2 === 0) {
    return acc * curr
  } else {
    return acc + curr
  }
}, 1)

console.log(final);

// 500 */

/* let myString = "1,2,3,EE,l,z,e,r,o,_,w,e,b,_,s,c,h,o,o,l,2,0,2,Z"
let zero = [];
let one = ","

let solution = myString.slice(zero.length, myString.length - true).split(",").filter(function (el) { return isNaN(el) }).map(function (el, i) {
  return el.length >= one.length ? el[zero.length] : el;
}).reduce(function (add, curr) {
  return curr === "_" ? add + " " : add + curr;
})

console.log(solution);
 */


//---------------------------------------------------------section14-----------------------------------------------------------


/* // Create Your Object Here

let member = {
  name: "Elzero",
  age: 38,
  country: "Egypt",
  fullDetails() {
    return `my name is ${member.name}, My age is ${member.age}, I live in ${member.country} `
  },
}

console.log(member.name); // Elzero
console.log(member.age); // 38
console.log(member.country); // Egypt
console.log(member.fullDetails());
// My Name Is Elzero, My Age Is 38, I Live in Egypt
 */


// Method One
// Create Your Object Here

/* let objMethodOne = {
  property: "Method One",
}

console.log(objMethodOne.property); // "Method One"

// Method Two
// Create Your Object Here


let objMethodTwo = Object.create({})

objMethodTwo.property = "Method TWO",

  console.log(objMethodTwo.property); // "Method Two"

// // Method Three
// // Create Your Object Here

let objMethodThree = new Object({})

objMethodThree.property = "Method Three"

console.log(objMethodThree.property); // "Method Three"

// // Method Four
// // Create Your Object Here

let objMethodFour = Object.assign({}, {property : "Method Four"})

console.log(objMethodFour.property); // "Method Four" */


/* let a = 1;

let threeNums = {
  b: 2,
  c: 3,
  d: 4,
};

let twoNums = {
  e: 5,
  f: 6,
};

// Create Your Object Here in One Line


let finalObject = Object.assign({}, {a}, threeNums, twoNums)

console.log(finalObject);


  a: 1
  b: 2
  c: 3
  d: 4
  e: 5
  f: 6 */


/* // The Object To Work With
let myFavGames = {
  "Trinity Universe": {
    publisher: "NIS America",
    price: 40,
  },
  "Titan Quest": {
    publisher: "THQ",
    bestThree: {
      one: "Immortal Throne",
      two: "Ragnarök",
      three: "Atlantis",
    },
    price: 50,
  },
  YS: {
    publisher: "Falcom",
    bestThree: {
      one: "Oath in Felghana",
      two: "Ark Of Napishtim",
      three: "origin",
    },
    price: 40,
  },
};

// Code One => How To Get Object Length ?
let objectLength = Object.assign({}, myFavGames);
// for (let i in objectLength) {

//   console.log(i);

// }

for (let key in objectLength) {
  console.log(`The Game Name Is ${key}`);
  console.log(`The Publisher Is ${objectLength[key].publisher}`);
  console.log(`The Price Is ${objectLength[key].price}`);

  // Check If Nested Object Has Property (bestThree)
  if ("bestThree" in objectLength[key]) {
    console.log("- Game Has Releases");
    console.log(`First => ${objectLength[key]["bestThree"]["one"]}`);
    console.log(`Second => ${objectLength[key]["bestThree"]["two"]}`);
    console.log(`Third => ${objectLength[key]["bestThree"]["three"]}`);
  }
  console.log("#".repeat(20));
}

// Ouput

"The Game Name Is Trinity Universe"
"The Publisher Is NIS America"
"The Price Is 40"
"####################"
"The Game Name Is Titan Quest"
"The Publisher Is THQ"
"The Price Is 50"
"- Game Has Releases"
"First => Immortal Throne"
"Second => Ragnarök"
"Third => Atlantis"
"####################"
"The Game Name Is YS"
"The Publisher Is Falcom"
"The Price Is 40"
"- Game Has Releases"
"First => Oath in Felghana"
"Second => Ark Of Napishtim"
"Third => origin"
"####################" */

/* // The Object To Work With
let myFavGames = {
  "Trinity Universe": {
    publisher: "NIS America",
    price: 40,
  },
  "Titan Quest": {
    publisher: "THQ",
    bestThree: {
      one: "Immortal Throne",
      two: "Ragnarök",
      three: "Atlantis",
    },
    price: 50,
  },
  YS: {
    publisher: "Falcom",
    bestThree: {
      one: "Oath in Felghana",
      two: "Ark Of Napishtim",
      three: "origin",
    },
    price: 40,
  },
};

// Code One => How To Get Object Length ?
let objectLength = Object.keys(myFavGames);

for (let i = 0; i < objectLength.length; i++) {
  console.log(`The Game Name Is ${objectLength[i]}`);
  console.log(`The Publisher Is ${myFavGames[objectLength[i]]["publisher"]}`);
  console.log(`The Price Is ${myFavGames[objectLength[i]]["price"]}`);

  // Check If Nested Object Has Property (bestThree)
  if (typeof myFavGames[objectLength[i]]["bestThree"] === "object") {
    console.log("- Game Has Releases");
    console.log(`First => ${myFavGames[objectLength[i]]["bestThree"]["one"]}`);
    console.log(`Second => ${myFavGames[objectLength[i]]["bestThree"]["two"]}`);
    console.log(`Third => ${myFavGames[objectLength[i]]["bestThree"]["three"]}`);
  }
  console.log("#".repeat(20));
}

// Ouput

"The Game Name Is Trinity Universe"
"The Publisher Is NIS America"
"The Price Is 40"
"####################"
"The Game Name Is Titan Quest"
"The Publisher Is THQ"
"The Price Is 50"
"- Game Has Releases"
"First => Immortal Throne"
"Second => Ragnarök"
"Third => Atlantis"
"####################"
"The Game Name Is YS"
"The Publisher Is Falcom"
"The Price Is 40"
"- Game Has Releases"
"First => Oath in Felghana"
"Second => Ark Of Napishtim"
"Third => origin"
"####################" */


/* // The Object To Work With
let myFavGames = {
  "Trinity Universe": {
    publisher: "NIS America",
    price: 40,
  },
  "Titan Quest": {
    publisher: "THQ",
    bestThree: {
      one: "Immortal Throne",
      two: "Ragnarök",
      three: "Atlantis",
    },
    price: 50,
  },
  YS: {
    publisher: "Falcom",
    bestThree: {
      one: "Oath in Felghana",
      two: "Ark Of Napishtim",
      three: "origin",
    },
    price: 40,
  },
};

// Code One => How To Get Object Length ?
let keys         = Object.keys(myFavGames);   // ["Trinity Universe", "Titan Quest", "YS"]
let objectLength = keys.length;               // 3

for (let i = 0; i < objectLength; i++) {

  console.log(`The Game Name Is ${keys[i]}`);
  console.log(`The Publisher Is ${myFavGames[keys[i]].publisher}`);
  console.log(`The Price Is ${myFavGames[keys[i]].price}`);

  // Check If Nested Object Has Property (bestThree)
  if ("bestThree" in myFavGames[keys[i]]) {
    console.log("- Game Has Releases");
    console.log(`First => ${myFavGames[keys[i]].bestThree.one}`);
    console.log(`Second => ${myFavGames[keys[i]].bestThree.two}`);
    console.log(`Third => ${myFavGames[keys[i]].bestThree.three}`);
  }
  console.log("#".repeat(20));
} */



//---------------------------------------------------------section15-----------------------------------------------------------


/* for (let i = 1; i <= 100; i++) {
  let myDiv = document.createElement("div");
  myDiv.className = "product";
  let myAttr = myDiv.setAttribute("value", i);
  let myHeader = document.createElement("h3");
  let hText = document.createTextNode(`this is a header number ${i}`);
  let myP = document.createElement("p")
  let pText = document.createTextNode(`this is a paragraphe number ${i}`)

  myHeader.appendChild(hText);
  myP.appendChild(pText);

  myDiv.appendChild(myHeader);
  myDiv.appendChild(myP);
  document.body.appendChild(myDiv);
}
 */


/* let number1 = document.getElementById("elzero");
console.log(number1);
let number2 = document.getElementsByClassName("element");
console.log(number2);
let number3 = document.getElementsByTagName("div");
console.log(number3);
let number5 = document.querySelector("#elzero");
console.log(number5);
let number6 = document.querySelector(".element");
console.log(number6);
let number7 = document.querySelector("div");
console.log(number7);
let number8 = document.querySelector("[name='js']");
console.log(number8);
let number9 = document.querySelectorAll("[name='js']")[0];
console.log(number9);
let number10 = document.querySelectorAll("div")[0];
console.log(number10);
let number11 = document.querySelectorAll("#elzero")[0];
console.log(number11);
let number12 = document.querySelectorAll(".element")[0];
console.log(number12);
let number13 = document.body.firstElementChild;
console.log(number13, "hello");
let number14 = document.body.firstChild;
console.log(number14, "hello");
let number15 = document.body.children[0];
console.log(number15, "hello");
let number16 = document.body.childNodes[0];
console.log(number16, "hello"); */


/* let myImage = document.querySelectorAll("[decoding = 'async']");
console.log(myImage);


// https://elzero.org/wp-content/themes/elzero/imgs/logo.png

for (let i = 0; i < myImage.length; i++) {
  myImage[i].setAttribute("src", "https://elzero.org/wp-content/themes/elzero/imgs/logo.png")
  myImage[i].setAttribute("alt", "Elzero Logo")
  console.log(myImage[i]);
} */


/* let amoutInput = document.querySelector("input");
console.log(amoutInput);

let usd = document.querySelector("#USD");
console.log(usd);

let egy = document.querySelector("#Egy");
console.log(egy);

amoutInput.addEventListener("input", function (event) {
  usd.innerHTML = event.target.value
  egy.innerHTML = (event.target.value * 15.6).toFixed(2)
})

amoutInput.addEventListener('input', function () {
  usd.innerHTML = amoutInput.value;
  egy.innerHTML = (amoutInput.value * 15.6).toFixed(2)
})
 */


/* let one = document.querySelector(".one");

let attOne = one.getAttribute("class");

let number = document.querySelectorAll("div")

console.log(one);

console.log(attOne);

let two = document.querySelector(".two");

let attTwo = two.getAttribute("class");

console.log(two);

console.log(attTwo);

if (one.getAttribute("class") !== one.getAttribute("title") && one.getAttribute("class") !== one.innerHTML) {
  one.setAttribute("title", attOne);
  console.log(one.getAttribute("title"));
  one.innerHTML = attOne;
}
if (two.getAttribute("class") !== two.getAttribute("title") && two.getAttribute("class") !== two.innerHTML) {
  two.setAttribute("title", attTwo)
  console.log(two.getAttribute("title"));
  two.innerHTML = `${attTwo} ${number.length}`
}
 */


/* let images = document.images;

for (let i = 0; i < images.length; i++) {

  if (images[i].getAttribute("alt")) {
    images[i].setAttribute("alt", "old")
  } else {
    images[i].setAttribute("alt", "Elzero New")
  }
}
 */



/* let inputEL = document.querySelectorAll("input");

let numerOfEl = inputEL[0]

let elText = inputEL[1]

let type = document.querySelector("select")

let submit = inputEL[2]


submit.addEventListener("click", function (e) {

  e.preventDefault();

  let existing = document.querySelectorAll(`.box`);

  existing.forEach(el => el.remove());

  console.log(`i remove it`);

  for (let i = 0; i < numerOfEl.value; i++) {

    let myDiv = document.createElement(type.value);

    myDiv.setAttribute("id", `id-${i + 1}`)
    
    myDiv.setAttribute("title", `Element`)
    
    let myText = document.createTextNode(elText.value);
    
    myDiv.appendChild(myText);
    
    let result = document.querySelector(".results");
    
    result.appendChild(myDiv);

    
    document.body.appendChild(result);
    
    result.classList.add(`griding`)
    
    myDiv.classList.add(`box`)

  }

  console.log(`iam working`);

}) */

/*         let body = document.querySelector("body")

        body.style.cssText = ("margin : 0; padding : 0 ; background-color : #c4c4c4")

        let mainDiv = document.createElement("div");

        mainDiv.className = "mainDiv"

        mainDiv.style.cssText = ("width : 100%; height: 1000px;")

        let header = document.createElement("div");

        header.style.cssText = ("display : flex; justify-content: space-between; align-item : center; padding : 10px 30px; background-color : white; height : 40px; width: 90%; margin : 20px auto; border-radius : 10px")

        let logo = document.createElement("img");

        logo.src = 'data:image/png;base64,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';

        header.prepend(logo);

        let ulLink = document.createElement("ul")

        ulLink.style.cssText = ("display : flex; justify-content: space-around; gap : 20px ;align-items : center ; width : 20%")

        for (let i = 0; i < 3; i++) {
          let liLinks = document.createElement("li");
          liLinks.style.cssText = ("list-style: none; color : blue; text-transform: capitalize; height : fit-content");
          let liP = document.createElement("p");
          liP.style.fontWeight = "bold"
          liP.textContent = "link's"
          liLinks.appendChild(liP);
          ulLink.appendChild(liLinks);
        }

        header.append(ulLink);

        mainDiv.prepend(header);

        let childDiv = document.createElement("div")

        childDiv.style.cssText = ("display : grid ; grid-template-columns: repeat(3, 1fr) ; justify-content: space-evenly ; height : 800px  ; width: 90%; margin : 20px auto; background-color : white ;border-radius : 10px; padding : 50px 30px 20px 30px");

        for (let i = 1; i <= 15; i++) {

          let grandChild = document.createElement("div");

          grandChild.textContent = "product"

          let grandP = document.createElement("p");

          grandP.textContent = i;

          grandP.style.cssText = ("font-size: 30px; margin: 0; padding : 0;");

          grandChild.prepend(grandP);

          grandChild.style.cssText = ("display : flex; flex-direction : column; text-align : center ; height : 80px; width : 350px; background-color : #9c4444; padding-top : 20px; color : white; border-radius : 10px; margin-left: 60px");

          childDiv.append(grandChild);
        }

        mainDiv.append(childDiv);

        let footer = document.createElement("div");

        let footerP = document.createElement("p")

        footerP.textContent = "CopyRight Itech-Log 2025"

        footerP.style.fontSize = "25px"

        footer.append(footerP);

        footer.style.cssText = (" display : flex; align-items : center ;justify-content : center; width : 100%; height : 100px; color : white; background-color : #9c4444");

        mainDiv.append(footer)

        document.body.appendChild(mainDiv); */

/* let links = document.querySelectorAll("a");

console.log(links.length);

for (let i = 0; i < links.length; i++) {

  if (links[i].className === "open" && links[i].textContent === "Elzero") {

    console.log("here");

    links[i].click();


  }
  else {

    console.log(`not Elzero`);


  }
}
 */

let inputs = document.querySelectorAll("input");

let addEl = inputs[0];

let removeEl = inputs[1]

let divs = document.querySelectorAll("div");

let current = divs[1]

let currentClassName = current.className;

let currentClassList = current.classList;

let classesListPlace = document.querySelector("div.classes-list");

let classPlaceShow = classesListPlace.querySelector("div");

classPlaceShow.style.cssText = ("display : flex; gap : 10px; justify-content : center; flex-wrap : wrap")

let regular = currentClassName.split(" ").sort();

window.onload = function () {

  for (let i = 0; i < currentClassList.length; i++) {

    let classPlaceShowP = document.createElement("p");

    classPlaceShowP.style.cssText = ("color : white; background-color: #9c4444; padding : 10px 35px; border-radius: 10px")

    classPlaceShowP.className = `child`

    classPlaceShowP.textContent = `${regular[i]}`

    classPlaceShow.append(classPlaceShowP);

  }

}

addEl.addEventListener("blur", function () {

  let newOne = addEl.value.split(" ");

  let alpha = [];

  if (addEl.value === "") {

    console.log("No adding ");

  } else {

    for (let i = 0; i < newOne.length; i++) {

      let existing = document.querySelectorAll(".child")

      existing.forEach(el => el.remove());

      let onlyOneNew = newOne.sort()[i].toLowerCase();

      currentClassList.add(onlyOneNew);
    }

    addEl.value = ""

    for (let i = 0; i < currentClassList.length; i++) {

      alpha.push(currentClassList[i])

    }

    for (let i = 0; i < alpha.length; i++) {

      let classPlaceShowP = document.createElement("p");

      classPlaceShowP.style.cssText = ("color : white; background-color: #9c4444; padding : 10px 35px; border-radius: 10px")

      classPlaceShowP.className = `child`

      classPlaceShowP.textContent = `${alpha.sort()[i]} `

      classPlaceShow.append(classPlaceShowP);
    }


  }

})

removeEl.addEventListener("blur", function () {

  let oldOne = removeEl.value.split(" ");

  let alpha = [];

  if (removeEl.value === "") {

    console.log("No Input avalible");

  }
  else {

    for (let i = 0; i < oldOne.length; i++) {

      let onlyOneNew = oldOne.sort()[i].toLowerCase();

      let existing = document.querySelectorAll(".child")

      existing.forEach(el => el.remove());

      console.log("i remove all ");

      currentClassList.remove(onlyOneNew)

    }

    for (let i = 0; i < currentClassList.length; i++) {

      alpha.push(currentClassList[i])

    }

    for (let i = 0; i < alpha.length; i++) {

      let classPlaceShowP = document.createElement("p");

      classPlaceShowP.style.cssText = ("color : white; background-color: #9c4444; padding : 10px 35px; border-radius: 10px")

      classPlaceShowP.className = `child`

      classPlaceShowP.textContent = `${alpha.sort()[i]}`

      classPlaceShow.append(classPlaceShowP);

    }

  }

  removeEl.value = ""

  console.log(currentClassList);

})












