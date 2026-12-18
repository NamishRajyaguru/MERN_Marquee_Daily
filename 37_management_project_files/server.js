const http = require("http")
const fs = require("fs")
const path = require("path")
const { readStudents, addStudent, searchStudent, deleteStudent } = require("./app")

const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost:3000")

    if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html" })
        res.end(fs.readFileSync(path.join(__dirname, "index.html"), "utf-8"))
        return
    }

    if (req.method === "GET" && url.pathname === "/students") {
        res.writeHead(200, { "Content-Type": "application/json" })
        res.end(JSON.stringify(readStudents()))
        return
    }

    if (req.method === "GET" && url.pathname === "/search") {
        const student = searchStudent(Number(url.searchParams.get("id")))
        res.writeHead(200, { "Content-Type": "application/json" })
        res.end(JSON.stringify(student || { message: "No Such Student Found" }))
        return
    }

    if (req.method === "POST" && url.pathname === "/add") {
        let body = ""
        req.on("data", (chunk) => { body += chunk })
        req.on("end", () => {
            const { name, university, course } = JSON.parse(body)
            const student = addStudent(name, university, course)
            res.writeHead(200, { "Content-Type": "application/json" })
            res.end(JSON.stringify(student))
        })
        return
    }

    if (req.method === "DELETE" && url.pathname === "/delete") {
        const deleted = deleteStudent(Number(url.searchParams.get("id")))
        res.writeHead(200, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ deleted }))
        return
    }

    res.writeHead(404)
    res.end("Not Found")
})

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
})
