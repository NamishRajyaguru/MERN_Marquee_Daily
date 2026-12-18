const fs = require("fs")

// let data = fs.readFileSync("data.txt", "utf-8")
// console.log(data)
// console.log("Read Successfully")

// fs.writeFileSync(
//     "user.txt",
//     "Name : Namish"
// )
// console.log("File Created Successfully")
// fs.appendFileSync(
//     "user.txt",
//     "\nCourse : B.Tech"
// )
// console.log(fs.readFileSync("user.txt", "utf-8"))

// fs.renameSync("user.txt", "student.txt")
// console.log("Rename Successful")

// fs.unlinkSync("data.txt")
// console.log("Deleted")

// fs.writeFileSync(
//     "data.txt",
//     "Name : Namish\nCity : Vadodara\nCourse : BCA"
// )
// let data = fs.readFileSync("data.txt", "utf-8")
// data = data.replace("BCA", "B.Tech")
// fs.writeFileSync(
//     "data.txt",
//     data
// )
// console.log("Updated")

// fs.mkdirSync("src")
// console.log("Folder Created")

// console.log(fs.readdirSync("."))

// fs.rmdirSync("src") // won't delete if not empty

fs.writeFile("employee.txt", "Dummy Data", (err)=>{
    if(err){
        console.log(err)
        return
    }
    console.log("File Created")
})

fs.readFile("employee.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err)
        return
    }
    console.log(data)
})

fs.appendFile("employee.txt", "\nName : Namish", (err) => {
    if (err) {
        console.log(err)
        return
    }
    console.log("Data Appended")
})

fs.readFile("employee.txt", "utf-8", (err, data) => {
    if (err) {
        console.log(err)
        return
    }
    data = data.replace("Dummy Data", "Employee Record")

    fs.writeFile("employee.txt", data, (err) => {
        if (err) {
            console.log(err)
            return
        }
        console.log("File Updated")
    })
})

fs.rename("employee.txt", "student.txt", (err) => {
    if (err) {
        console.log(err)
        return
    }
    console.log("Rename Successful")
})

fs.unlink("student.txt", (err) => {
    if (err) {
        console.log(err)
        return
    }
    console.log("Deleted")
})

fs.mkdir("src", (err) => {
    if (err) {
        console.log(err)
        return
    }
    console.log("Folder Created")
})

fs.readdir(".", (err, files) => {
    if (err) {
        console.log(err)
        return
    }
    console.log(files)
})

fs.rmdir("src", (err) => {
    if (err) {
        console.log(err)
        return
    }
    console.log("Folder Deleted")
})