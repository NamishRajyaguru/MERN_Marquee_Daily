const http = require("http")
const fs = require("fs")
const path = require("path")
const {
    readStudents,
    addStudent,
    searchStudent,
    deleteStudent
} = require("./app")

const PORT = 3000

function sendJson(res, statusCode, payload){
    res.writeHead(statusCode, { "Content-Type": "application/json" })
    res.end(JSON.stringify(payload))
}

function readRequestBody(req){
    return new Promise((resolve, reject)=>{
        let body = ""
        req.on("data", (chunk)=>{ body += chunk })
        req.on("end", ()=>{
            try{
                resolve(body ? JSON.parse(body) : {})
            }
            catch(err){
                reject(err)
            }
        })
        req.on("error", reject)
    })
}

const server = http.createServer(async (req, res)=>{
    const reqUrl = new URL(req.url, `http://localhost:${PORT}`)
    const pathname = reqUrl.pathname

    if(req.method === "GET" && pathname === "/"){
        const htmlPath = path.join(__dirname, "index.html")
        const html = fs.readFileSync(htmlPath, "utf-8")
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
        res.end(html)
        return
    }

    if(req.method === "GET" && pathname === "/api/students"){
        const students = readStudents()
        sendJson(res, 200, { students })
        return
    }

    if(req.method === "GET" && pathname === "/api/students/search"){
        const id = Number(reqUrl.searchParams.get("id"))
        if(!id){
            sendJson(res, 400, { error: "Valid student ID is required" })
            return
        }
        const student = searchStudent(id)
        if(!student){
            sendJson(res, 404, { error: "No Such Student Found" })
            return
        }
        sendJson(res, 200, { student })
        return
    }

    if(req.method === "POST" && pathname === "/api/students"){
        try{
            const { name, university, course } = await readRequestBody(req)
            if(!name || !university || !course){
                sendJson(res, 400, { error: "Name, university, and course are required" })
                return
            }
            const student = addStudent(name.trim(), university.trim(), course.trim())
            sendJson(res, 201, { student })
        }
        catch(err){
            sendJson(res, 400, { error: "Invalid JSON body" })
        }
        return
    }

    if(req.method === "DELETE" && pathname === "/api/students"){
        const id = Number(reqUrl.searchParams.get("id"))
        if(!id){
            sendJson(res, 400, { error: "Valid student ID is required" })
            return
        }
        const deleted = deleteStudent(id)
        if(!deleted){
            sendJson(res, 404, { error: "No Such Student Found" })
            return
        }
        sendJson(res, 200, { message: "Student Deleted Successfully" })
        return
    }

    sendJson(res, 404, { error: "Not Found" })
})

server.listen(PORT, ()=>{
    console.log(`Server running at http://localhost:${PORT}`)
})
