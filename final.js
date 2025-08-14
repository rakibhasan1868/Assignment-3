/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
var divideArea = area / 2;
console.log(divideArea);


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if (money >= 25000) {
  console.log("Laptop");
} else if (money >=10000) {
  console.log("cycle");
} else {
  console.log("chocolate");
}



/** Problem -03 ( Medicine Planner ) */
var lastDay =11;
//write your code here
for (var day = 1; day <= lastDay; day++)
{
  if (day % 3 === 0)
  {
    console.log("Day " + day + ": medicine");
  }
  else {
    console.log("Day " + day + ": rest");
  }
}


/** Problem 04 - (Delete / Store) */

var fileName = "pdfData.jpg";

// write your code here

if (
fileName.startsWith("#") ||
fileName.endsWith(".pdf") ||
fileName.endsWith(".docx")

)

{
console.log("Store");
}

else {
console.log("Delete");
}



/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99,department: "eee"  }


//write your code here
var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";

console.log(email);


/** Problem 06: (Current Salary) */

var experience = 30;

var startingSalary = 45000;

// write your code here

var currentSalary = startingSalary;

for (var i = 1; i <= experience; i++)

{
currentSalary += currentSalary * 0.05;
}
console.log(currentSalary.toFixed(2));