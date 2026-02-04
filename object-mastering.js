const students = {
  "-Alice": 85,
  "Bob": 92,
  "Charlie": 78
};
// Accessing properties using dot notation and bracket notation
console.log(students.Bob);

// console.log(students.-Alice)  // SyntaxError: Unexpected token '.'
console.log(students["-Alice"]); // Correct way to access the property with special character


const studentsDetails = {
    id: 101,
    name: 'John Doe',
    age: 20,
    isEnrolled: true,
    family: {
        father: {name: 'Mr. Doe',
                 age: 50,
                 occupation: 'Engineer'
        },
        mother: {name: 'Mrs. Doe',
                    age: 48,    
                    '-occupation': 'Teacher'
        }
    },
    subjects: ['Math', 'Science', 'History']
};

console.log(studentsDetails.family.father.name); // Accessing nested object property
console.log(studentsDetails.subjects[1]); // Accessing array element within the object
console.log(studentsDetails.family?.mother['-occupation']); // Accessing property with special character using dot notation

console.log(studentsDetails['family']['mother']['-occupation']); // Accessing property with special character using bracket notation