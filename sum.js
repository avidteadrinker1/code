let array = [];

for (let i = 0; i <= 100; i++) {
   array.push(i);
}

let sum = 0;

for (let index = 0; index < array.length; index++) {
   const element = array[index];
   sum += element;
}

console.log(sum);