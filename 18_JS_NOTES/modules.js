// -----------------------------------------
// FS MODULE
// -----------------------------------------

const fs = require("fs")

fs.readFileSync("data.txt", "utf-8")
fs.writeFileSync("data.txt", "Hello")
fs.appendFileSync("data.txt", "\nNew Data")
fs.renameSync("data.txt", "new.txt")
fs.unlinkSync("new.txt")
fs.mkdirSync("src")
fs.readdirSync(".")

// -----------------------------------------
// PATH MODULE
// -----------------------------------------

const path = require("path")

console.log(path.basename("folder/file.txt"))
console.log(path.dirname("folder/file.txt"))
console.log(path.extname("file.txt"))
console.log(path.join("folder", "file.txt"))
console.log(path.resolve("file.txt"))
console.log(path.isAbsolute("file.txt"))
console.log(path.parse("folder/file.txt"))

// -----------------------------------------
// OS MODULE
// -----------------------------------------

const os = require("os")

console.log(os.platform())
console.log(os.arch())
console.log(os.hostname())
console.log(os.type())
console.log(os.release())
console.log(os.totalmem())
console.log(os.freemem())
console.log(os.cpus())

// -----------------------------------------
// HTTP MODULE
// -----------------------------------------

const http = require("http")

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" })
    res.write("Hello World")
    res.end()
})

server.listen(3000, () => {
    console.log("Server running on port 3000")
})

// -----------------------------------------
// URL MODULE
// -----------------------------------------

const url = require("url")

const myURL = new URL("https://example.com:8080/products?id=10")

console.log(myURL.href)
console.log(myURL.hostname)
console.log(myURL.port)
console.log(myURL.pathname)
console.log(myURL.search)
console.log(myURL.searchParams.get("id"))
console.log(url.fileURLToPath(myURL))

// -----------------------------------------
// EVENTS MODULE
// -----------------------------------------

const EventEmitter = require("events")

const emitter = new EventEmitter()

emitter.on("greet", () => {
    console.log("Hello")
})

emitter.once("welcome", () => {
    console.log("Welcome")
})

emitter.emit("greet")
emitter.emit("welcome")
emitter.emit("welcome")

emitter.removeAllListeners("greet")

// -----------------------------------------
// CRYPTO MODULE
// -----------------------------------------

const crypto = require("crypto")

console.log(crypto.randomUUID())
console.log(crypto.randomBytes(16).toString("hex"))
console.log(crypto.createHash("sha256").update("hello").digest("hex"))
console.log(crypto.getHashes())
console.log(crypto.getCiphers())

// -----------------------------------------
// UTIL MODULE
// -----------------------------------------

const util = require("util")

console.log(util.format("Name: %s, Age: %d", "Namish", 21))
console.log(util.types.isDate(new Date()))
console.log(util.types.isArrayBuffer(new ArrayBuffer(8)))
console.log(util.inspect({ name: "Namish", age: 21 }))
console.log(util.isDeepStrictEqual({ a: 1 }, { a: 1 }))

// -----------------------------------------
// QUERYSTRING MODULE
// -----------------------------------------

const querystring = require("querystring")

const params = querystring.parse("name=Namish&course=BTech")

console.log(params)
console.log(querystring.stringify(params))
console.log(querystring.escape("Hello World"))
console.log(querystring.unescape("Hello%20World"))
console.log(querystring.decode("a=1&b=2"))