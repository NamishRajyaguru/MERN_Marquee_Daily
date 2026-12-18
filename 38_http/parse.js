// data : req data received in chunk
// end : complete received
// err 

const http = require('http')
const server = http.createServer((req, res)=>{
    if(req.method === "POST" && req.url === "/students"){
        let body = ""

        // Receive request data
        req.on("data", (chunk)=>{
            console.log("Received data: ", chunk.toString())
            body += chunk.toString()
        })

        // Process complete request body
        req.on("end", ()=>{
            try{
                const student = JSON.parse(body)
                console.log("Student Data: ", student)
                res.writeHead(201, {
                    "Content-Type" : "application/json"
                })
                res.end(JSON.stringify({
                    success : true,
                    message : "Student created successfully",
                    data : student
                }))
            }
            catch(err){
                res.writeHead(400, {
                    "Content-Type" : "application/json"
                })
                res.end(JSON.stringify({
                    success : false,
                    message : "Invalid Data"
                }))
            }
        })
        req.on("error", (error)=>{
            console.log(error)
        })
        return
    }

    res.writeHead(404, { "Content-Type": "application/json" })
    res.end(JSON.stringify({ success: false, message: "Not Found" }))
})

server.listen(3000, ()=>{
    console.log("server running")
})

// Client sends post request -> collect incoming request [req.on(data)]
// -> [req.on("end")] complete body rec -> convert string to object