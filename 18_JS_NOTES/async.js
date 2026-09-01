// =========================================
// JavaScript Asynchronous JavaScript
// Call Stack, Callbacks, Event Loop,
// Queues, Promises & Async/Await
// =========================================


// -----------------------------------------
// Synchronous JavaScript
// -----------------------------------------

// Code executes line-by-line.
// Each statement waits for the previous one.

{
    console.log("First");
    console.log("Second");
    console.log("Third");
}

// Output:
// First
// Second
// Third


// -----------------------------------------
// Asynchronous JavaScript
// -----------------------------------------

// Code can start a task and continue executing
// without waiting for that task to finish.

{
    console.log("Start");

    setTimeout(() => {
        console.log("Async Task");
    }, 1000);

    console.log("End");
}

// Output:
// Start
// End
// Async Task


// -----------------------------------------
// Call Stack
// -----------------------------------------

// Call Stack keeps track of functions currently
// being executed.
//
// It follows LIFO:
// Last In -> First Out.

{
    function one() {
        two();
    }

    function two() {
        console.log("Hello");
    }

    one();
}

// Stack:
//
// one()
//   ↓
// two()
//   ↓
// console.log()
//   ↓
// Empty


// -----------------------------------------
// Callback Function
// -----------------------------------------

// A callback is a function passed to another
// function to be executed later.

{
    function greet(name, callback) {

        console.log("Hello " + name);

        callback();
    }

    function done() {
        console.log("Done");
    }

    greet("Bob", done);
}


// -----------------------------------------
// Callback with setTimeout()
// -----------------------------------------

// setTimeout() executes the callback after
// the specified delay.

{
    setTimeout(() => {
        console.log("Executed later");
    }, 1000);
}


// -----------------------------------------
// Callback Hell
// -----------------------------------------

// Deeply nested callbacks make code difficult
// to read, maintain and debug.

{
    doTask1(() => {

        doTask2(() => {

            doTask3(() => {

                doTask4(() => {

                    console.log("Done");

                });

            });

        });

    });
}

// Solution:
// Promises and async/await


// -----------------------------------------
// Browser / Runtime APIs
// -----------------------------------------

// The browser provides APIs for tasks such as:
// timers, DOM events, network requests, etc.
//
// These operations do not execute directly
// on the JavaScript Call Stack.

{
    console.log("Start");

    setTimeout(() => {
        console.log("Timer finished");
    }, 1000);

    console.log("End");
}


// -----------------------------------------
// Event Loop
// -----------------------------------------

// Event Loop continuously checks whether the
// Call Stack is empty.
//
// If the stack is empty, it moves waiting
// callbacks from queues to the stack.


// Flow:
//
// Call Stack
//     ↓
// Browser APIs
//     ↓
// Queue
//     ↓
// Event Loop
//     ↓
// Call Stack


// -----------------------------------------
// Task / Callback Queue
// -----------------------------------------

// Stores callbacks of tasks such as timers
// and DOM events waiting to execute.

{
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 0);

    console.log("C");
}

// Output:
// A
// C
// B

// Even 0ms does NOT mean immediately.
// The callback must wait for the Call Stack
// to become empty.


// -----------------------------------------
// Microtask Queue
// -----------------------------------------

// Promise callbacks are placed in the
// Microtask Queue.
//
// Microtasks have higher priority than
// normal task/callback queue tasks.

{
    console.log("A");

    setTimeout(() => {
        console.log("B");
    }, 0);

    Promise.resolve().then(() => {
        console.log("C");
    });

    console.log("D");
}

// Output:
// A
// D
// C
// B


// -----------------------------------------
// Event Loop Priority
// -----------------------------------------

// After synchronous code finishes:
//
// 1. Microtask Queue
// 2. Task / Callback Queue

//
// Microtasks are processed before the next
// normal task.


/*
    Synchronous Code
          ↓
      Call Stack
          ↓
    Microtask Queue
          ↓
     Task Queue
*/


// -----------------------------------------
// Promise
// -----------------------------------------

// Promise represents the eventual result
// of an asynchronous operation.
//
// States:
//
// Pending
//    ↓
// Fulfilled
//
// OR
//
// Pending
//    ↓
// Rejected


// -----------------------------------------
// Creating a Promise
// -----------------------------------------

{
    let promise = new Promise((resolve, reject) => {

        let success = true;

        if (success) {
            resolve("Task successful");
        } else {
            reject("Task failed");
        }
    });

    console.log(promise);
}


// -----------------------------------------
// resolve()
// -----------------------------------------

// Marks the Promise as fulfilled
// and provides a result.

{
    let promise = new Promise((resolve) => {

        resolve("Success");

    });

    promise.then(result => {
        console.log(result);
    });
}


// -----------------------------------------
// reject()
// -----------------------------------------

// Marks the Promise as rejected
// and provides an error.

{
    let promise = new Promise((resolve, reject) => {

        reject("Something went wrong");

    });

    promise.catch(error => {
        console.log(error);
    });
}


// -----------------------------------------
// then()
// -----------------------------------------

// Runs when the Promise is fulfilled.

{
    Promise.resolve("Hello")
        .then(result => {
            console.log(result);
        });
}


// -----------------------------------------
// catch()
// -----------------------------------------

// Handles Promise rejection/errors.

{
    Promise.reject("Error")
        .catch(error => {
            console.log(error);
        });
}


// -----------------------------------------
// finally()
// -----------------------------------------

// Runs regardless of success or failure.

{
    Promise.resolve("Done")
        .finally(() => {
            console.log("Cleanup");
        });
}


// -----------------------------------------
// Promise Chaining
// -----------------------------------------

// Multiple asynchronous operations can be
// chained using then().

{
    Promise.resolve(10)

        .then(num => {
            return num * 2;
        })

        .then(num => {
            return num + 5;
        })

        .then(result => {
            console.log(result);
        })

        .catch(error => {
            console.log(error);
        });
}


// -----------------------------------------
// Returning a Promise
// -----------------------------------------

// Returning a Promise from then()
// allows the next then() to wait for it.

{
    Promise.resolve(10)

        .then(num => {

            return new Promise(resolve => {

                setTimeout(() => {
                    resolve(num * 2);
                }, 1000);

            });

        })

        .then(result => {
            console.log(result);
        });
}


// -----------------------------------------
// Promise.resolve()
// -----------------------------------------

// Creates an already fulfilled Promise.

{
    Promise.resolve("Success")
        .then(value => {
            console.log(value);
        });
}


// -----------------------------------------
// Promise.reject()
// -----------------------------------------

// Creates an already rejected Promise.

{
    Promise.reject("Failed")
        .catch(error => {
            console.log(error);
        });
}


// -----------------------------------------
// Promise.all()
// -----------------------------------------

// Waits for ALL Promises to fulfill.
// Rejects if any Promise rejects.

{
    let p1 = Promise.resolve(10);
    let p2 = Promise.resolve(20);
    let p3 = Promise.resolve(30);

    Promise.all([p1, p2, p3])
        .then(results => {
            console.log(results);
        });
}

// Output:
// [10, 20, 30]


// -----------------------------------------
// Promise.allSettled()
// -----------------------------------------

// Waits for all Promises regardless of
// whether they succeed or fail.

{
    let p1 = Promise.resolve("Success");
    let p2 = Promise.reject("Failed");

    Promise.allSettled([p1, p2])
        .then(results => {
            console.log(results);
        });
}


// -----------------------------------------
// Promise.race()
// -----------------------------------------

// Returns the result of the first Promise
// to settle (fulfilled OR rejected).

{
    let p1 = new Promise(resolve => {
        setTimeout(() => resolve("First"), 1000);
    });

    let p2 = new Promise(resolve => {
        setTimeout(() => resolve("Second"), 500);
    });

    Promise.race([p1, p2])
        .then(result => {
            console.log(result);
        });
}

// Output:
// Second


// -----------------------------------------
// Promise.any()
// -----------------------------------------

// Returns the first fulfilled Promise.
// Ignores rejected Promises unless all reject.

{
    let p1 = Promise.reject("Failed");
    let p2 = Promise.resolve("Success");
    let p3 = Promise.resolve("Another Success");

    Promise.any([p1, p2, p3])
        .then(result => {
            console.log(result);
        });
}

// Output:
// Success


// -----------------------------------------
// async Function
// -----------------------------------------

// An async function ALWAYS returns a Promise.

{
    async function greet() {
        return "Hello";
    }

    greet().then(result => {
        console.log(result);
    });
}


// -----------------------------------------
// await
// -----------------------------------------

// await pauses execution of the async function
// until the Promise settles.
//
// It does NOT block the entire JavaScript thread.

{
    async function getData() {

        let result = await Promise.resolve("Data");

        console.log(result);
    }

    getData();
}


// -----------------------------------------
// async + await
// -----------------------------------------

// Makes asynchronous code easier to read,
// similar to synchronous code.

{
    function getUser() {

        return Promise.resolve({
            name: "Bob"
        });
    }

    async function showUser() {

        let user = await getUser();

        console.log(user.name);
    }

    showUser();
}


// -----------------------------------------
// try...catch with async/await
// -----------------------------------------

// catch handles rejected Promises.

{
    async function getData() {

        try {

            let result = await Promise.reject("Failed");

            console.log(result);

        } catch (error) {

            console.log(error);
        }
    }

    getData();
}


// -----------------------------------------
// Sequential await
// -----------------------------------------

// Each operation waits for the previous one.

{
    async function run() {

        let a = await Promise.resolve(10);

        let b = await Promise.resolve(20);

        console.log(a + b);
    }

    run();
}


// -----------------------------------------
// Parallel Promises
// -----------------------------------------

// Start independent operations together
// instead of waiting for each one separately.

{
    async function run() {

        let p1 = Promise.resolve(10);
        let p2 = Promise.resolve(20);

        let [a, b] = await Promise.all([p1, p2]);

        console.log(a + b);
    }

    run();
}


// -----------------------------------------
// Event Listener as Callback
// -----------------------------------------

// Event listeners use callback functions.

{
    button.addEventListener("click", () => {

        console.log("Button clicked");

    });
}

// The callback runs when the event occurs.


// -----------------------------------------
// Event Loop Example
// -----------------------------------------

{
    console.log("1");

    setTimeout(() => {
        console.log("2");
    }, 0);

    Promise.resolve().then(() => {
        console.log("3");
    });

    console.log("4");
}

// Output:
// 1
// 4
// 3
// 2

// Why?
//
// 1, 4 -> synchronous code
// 3    -> Microtask (Promise)
// 2    -> Task Queue (setTimeout)


// -----------------------------------------
// Important Terms
// -----------------------------------------

// Call Stack
// -> Executes currently running functions.
//
// Callback
// -> Function passed to another function.
//
// Callback Hell
// -> Excessive nested callbacks.
//
// Promise
// -> Represents a future async result.
//
// resolve()
// -> Fulfills a Promise.
//
// reject()
// -> Rejects a Promise.
//
// then()
// -> Handles successful Promise result.
//
// catch()
// -> Handles Promise errors.
//
// finally()
// -> Runs after Promise settles.
//
// async
// -> Makes a function return a Promise.
//
// await
// -> Waits for a Promise inside an async function.
//
// Event Loop
// -> Moves waiting callbacks to the Call Stack.
//
// Task Queue
// -> Stores callbacks from tasks like timers/events.
//
// Microtask Queue
// -> Stores Promise callbacks and has higher priority.


// -----------------------------------------
// Callback vs Promise vs async/await
// -----------------------------------------

/*

Callback:

    doTask(() => {
        console.log("Done");
    });


Promise:

    doTask()
        .then(result => {
            console.log(result);
        });


async/await:

    async function run() {

        let result = await doTask();

        console.log(result);
    }

*/


// -----------------------------------------
// Best Practices
// -----------------------------------------

// ✔ Prefer Promises over deeply nested callbacks.
// ✔ Use async/await for readable asynchronous code.
// ✔ Use try...catch with async/await.
// ✔ Use Promise.all() for independent operations.
// ✔ Remember that await pauses only the async function.
// ✔ Remember that Promise callbacks run as microtasks.


// =========================================
// End of Notes
// =========================================