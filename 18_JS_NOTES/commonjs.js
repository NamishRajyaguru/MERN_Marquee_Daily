// =========================================
// JavaScript CommonJS Modules
// =========================================


// -----------------------------------------
// What is CommonJS?
// -----------------------------------------

// CommonJS is a module system used mainly in Node.js.
// It allows files to import and export code.


// -----------------------------------------
// module.exports
// -----------------------------------------

// Exports values from the current file.

{
    // math.js

    function add(a, b) {
        return a + b;
    }

    module.exports = add;
}


// -----------------------------------------
// require()
// -----------------------------------------

// Imports values from another CommonJS module.

// Example (app.js):
//
// const add = require("./math");
//
// console.log(add(2, 3));


// -----------------------------------------
// Exporting Multiple Values
// -----------------------------------------

// Export multiple functions or variables.

{
    // math.js

    function add(a, b) {
        return a + b;
    }

    function subtract(a, b) {
        return a - b;
    }

    module.exports = {
        add,
        subtract
    };
}


// -----------------------------------------
// Importing Multiple Values
// -----------------------------------------

// Destructure the imported object.

// Example (app.js):
//
// const { add, subtract } = require("./math");
//
// console.log(add(10, 5));
// console.log(subtract(10, 5));


// -----------------------------------------
// exports Shortcut
// -----------------------------------------

// exports is a shortcut referencing module.exports.

{
    // math.js

    exports.add = (a, b) => a + b;

    exports.multiply = (a, b) => a * b;
}


// -----------------------------------------
// exports vs module.exports
// -----------------------------------------

// module.exports is the actual exported value.
// exports is initially a reference to module.exports.
//
// Correct:

{
    exports.name = "Alice";

    module.exports.age = 20;
}

// Incorrect:

{
    // This only reassigns the local exports variable.
    // It does NOT change module.exports.

    exports = {
        name: "Alice"
    };
}


// -----------------------------------------
// Exporting a Class
// -----------------------------------------

// Classes can also be exported.

{
    // person.js

    class Person {

        constructor(name) {
            this.name = name;
        }

        greet() {
            console.log("Hello " + this.name);
        }
    }

    module.exports = Person;
}

// Import:
//
// const Person = require("./person");
//
// const p = new Person("Bob");
// p.greet();


// -----------------------------------------
// Exporting an Object
// -----------------------------------------

// An entire object can be exported.

{
    // config.js

    const config = {
        appName: "MyApp",
        version: 1.0
    };

    module.exports = config;
}


// -----------------------------------------
// Built-in Node.js Modules
// -----------------------------------------

// Node.js provides built-in modules.

{
    const fs = require("fs");
    const path = require("path");
    const os = require("os");

    console.log(path.basename("/home/user/file.txt"));
    console.log(os.platform());
}


// -----------------------------------------
// Importing Local Modules
// -----------------------------------------

// Use ./ for the current directory.
// Use ../ for the parent directory.
//
// const math = require("./math");
// const user = require("../user");


// -----------------------------------------
// Importing Core Modules
// -----------------------------------------

// Core modules are provided by Node.js.
//
// const fs = require("fs");
// const http = require("http");
// const path = require("path");


// -----------------------------------------
// Importing Third-Party Modules
// -----------------------------------------

// Install packages using npm.
//
// npm install express
//
// Import:
//
// const express = require("express");


// -----------------------------------------
// __dirname
// -----------------------------------------

// Returns the directory path of the current module.
//
// console.log(__dirname);


// -----------------------------------------
// __filename
// -----------------------------------------

// Returns the full path of the current module.
//
// console.log(__filename);


// -----------------------------------------
// module Object
// -----------------------------------------

// Contains information about the current module.
//
// console.log(module.filename);
// console.log(module.exports);


// -----------------------------------------
// Module Caching
// -----------------------------------------

// Required modules are cached after first loading.
// Requiring them again normally returns the cached exports.


// -----------------------------------------
// CommonJS Characteristics
// -----------------------------------------

// ✔ Uses require() to import.
// ✔ Uses module.exports / exports to export.
// ✔ Primarily used in Node.js.
// ✔ Loads modules synchronously.
// ✔ Supports module caching.
// ✔ Each file has its own module scope.


// -----------------------------------------
// CommonJS vs ES Modules
// -----------------------------------------

/*

CommonJS                 ES Modules

require()                import
module.exports           export
module.exports = value   export default value
Node.js focused          JavaScript standard
Synchronous loading      Static module imports

*/


// -----------------------------------------
// Best Practices
// -----------------------------------------

// ✔ Keep modules small and reusable.
// ✔ Export only what is needed.
// ✔ Prefer const when importing.
// ✔ Avoid circular dependencies.
// ✔ Use consistent module systems.
// ✔ Don't mix CommonJS and ES Modules unnecessarily.


// =========================================
// End of Notes
// =========================================