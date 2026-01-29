// 1. We are managing a data structure of students -  representing a student with 'firstName' and 'age' properties.
// 2. The 'updateStudentAge' function is supposed to update the age of a student his/her first name
// 3. However, some students have the same first name !
// 4. To fix this bug, we want to add 2 properties : lastName and batch  (given a firstName + lastName + batch we do not expect duplication)

// TODO:
// - Update the data strucure and the functions to manage those new properties
const STUDENTS_DATA = [
  { firstName: "An", lastName: "Chon", age: 20 },
  { firstName: "Bình", lastName: "Mah", age: 22 },
  { firstName: "Cẩm", lastName: "Mong", age: 21 },
  { firstName: "An", lastName: "Joun", age: 19 }, // Duplicate first name !
];

/**
 * Update 1 student age, given his/her first name
 * @param {string} firstName - the student first name
 * @param {string} lastName
 * @param {age} newAge  - the student new age
 */
function updateStudentAge(firstName, newAge) {
  let student = STUDENTS_DATA.find((s) => s.firstName === firstName);

  const uniqueElements = new Set();
  const duplicates = [];

  // Create a duplicate array for duplicated names
  STUDENTS_DATA.forEach(item => {
    if (uniqueElements.has(item.firstName)) {
      duplicates.push(item.firstName);
    } else {
      uniqueElements.add(item.firstName);
    }
  });

  let dupped = duplicates.find(x => x === student.firstName);
  console.log(dupped);

  if (dupped) {
    const lastname = prompt("Duplicate First Name found! Enter last name: ");
    let final = STUDENTS_DATA.find(x => x.lastName === lastname);
    final.age = newAge;
  } else {
    student.age = newAge;
  }
}

// 1 - Update An age to 30
updateStudentAge("An", 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
