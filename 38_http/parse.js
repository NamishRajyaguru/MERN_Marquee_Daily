// data : req data received in chunk
// end : complete received
// err : 

const http = require('http')
const server = http.createServer((req, res)=>{
    if(req.method === "POST" && req.url === "/students"){
        let body = ""
        req.on("data", (chunk)=>{
            console.log("Received data: ", chunk)
            body +=
        })
    }
})