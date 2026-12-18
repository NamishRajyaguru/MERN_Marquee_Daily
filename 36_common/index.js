const os = require("os")
// console.log (os.platform())
// console.log (os.arch())
// console.log(os.freemem())
// console.log(os.totalmem())
// console.log(os.hostname())
// console.log(os.homedir())
// console.log(os.uptime() / 3600)
// console.log(os.cpus())

const math = require("./math")
// console.log(math.sum(5, 5))
// console.log(math.subtract(5, 5))

const path = require("path")
// const filePath = "C:/Users/admin/Documents/MERN effects/36_common/index.js"
// console.log(path.basename(filePath, ".js"))
// console.log(path.dirname(filePath))
// console.log(path.extname(filePath))

// const fileP = path.join(
//     __dirname,
//     "folder",
//     "images",
//     "photo.png",
//     "server.js"
// )
// console.log(fileP)

const res = path.resolve(
    "folder",
    "server.js"
)
console.log(res)
console.log(path.isAbsolute("C:/Users/admin/Documents/MERN effects/36_common/index.js"))
console.log(path.isAbsolute("admin/Documents/MERN effects/36_common/index.js"))