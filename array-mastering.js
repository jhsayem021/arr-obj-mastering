const emailTeam = ['bodrul', 'sabbir', 'shanto', 'emon', 'rakib'];

console.log('Original Array:', emailTeam);
// Adding a new element to the end of the array
emailTeam.push('monjure', 'jewel');
console.log('adding new member to the team = '+ emailTeam);

emailTeam.pop();
console.log('removing last member from the team = '+ emailTeam);

// can store removed array element in a variable
const removeElement = emailTeam.pop();
console.log('removed element using pop = '+ removeElement);


emailTeam.shift();
console.log('remove member to the beginning of the team = '+ emailTeam);

const firstRemoved = emailTeam.shift();
console.log('removed first member = '+ firstRemoved);

emailTeam.unshift('Karjon',);
console.log('adding new member to the beginning of the team = '+ emailTeam);