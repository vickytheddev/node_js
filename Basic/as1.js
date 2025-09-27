let students = process.argv.slice(2);
for (let i = 0; i < students.length - 1; i++) {
    for (let j = 0; j < students.length - i - 1; j++) {
        if (students[j].toLowerCase() > students[j + 1].toLowerCase()) {
            let temp = students[j];
            students[j] = students[j + 1];
            students[j + 1] = temp;
        }
    }
}
console.log("Sorted Student Names:");
for (let name of students) {
    console.log(name);
}
