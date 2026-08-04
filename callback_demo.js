// Synchronous Function
function synchronousTask() {
    console.log("1. Synchronous Task Started");
    console.log("2. Synchronous Task Completed");
}

// Asynchronous Function with Callback
function asynchronousTask(callback) {
    console.log("3. Asynchronous Task Started");

    setTimeout(() => {
        console.log("4. Asynchronous Task Completed");
        callback();
    }, 2000);
}

// Callback Function
function callbackFunction() {
    console.log("5. Callback Function Executed");
}

// Program Execution
synchronousTask();
asynchronousTask(callbackFunction);

console.log("6. Program Continues...");
