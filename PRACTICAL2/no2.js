const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tasks = [];

function showMenu() {
    console.log('\n---------------MENU---------------');
    console.log('1. Add Task');
    console.log('2. View All Tasks');
    console.log('3. Exit');
    console.log('----------------------------------');
    rl.question('Choose an option (1-3): ', handleMenuChoice);
}

function handleMenuChoice(choice) {
    switch (choice) {
        case '1':
            addTask();
            break;
        case '2':
            viewTasks();
            break;
        case '3':
            exitApp();
            break;
        default:
            console.log('Please enter 1 to 3.');
            showMenu();
    }
}

function addTask() {
    rl.question('Enter a new task: ', (task) => {
        if (task.trim() === '') {
            console.log('Task cannot be empty.');
        } else {
            tasks.push(task);
            console.log('Task added!');
        }
        showMenu();
    });
}

function viewTasks() {
    console.log('\n--- Your Tasks ---');
    if (tasks.length === 0) {
        console.log('No tasks yet.');
    } else {
        tasks.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
    showMenu();
}

function exitApp() {
    console.log('Goodbye!');
    rl.close();
}

showMenu();
