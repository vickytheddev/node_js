let args = process.argv.slice(2);
let numbers = args.map(Number);
let sum = 0;
let smallest = numbers[0];
let largest = numbers[0];
for (let i = 0; i < numbers.length; i++) {
    let num = numbers[i];
    
    sum += num;

    if (num < smallest) {
        smallest = num;
    }

    if (num > largest) {
        largest = num;
    }
}
let average = sum / numbers.length;

console.log("Sum:", sum);
console.log("Average:", average);
console.log("Smallest:", smallest);
console.log("Largest:", largest);
