const fs = require("fs")
const path = require("path")

// File path
const filePath = path.join(__dirname, "student.json")

// Read students
function readStudents(){
    try{
        if(!fs.existsSync(filePath)){
            return []
        }
        const data = fs.readFileSync(filePath, "utf-8")
        return JSON.parse(data)
    }
    catch(err){
        console.log("Error reading student data: ", err)
        return []
    }
}

// Save students
function saveStudents(students){
    fs.writeFileSync(filePath, JSON.stringify(students, null, 2))
}

function printStudent(student){
    console.log("ID: ", student.id)
    console.log("Name: ", student.name)
    console.log("Course: ", student.course)
    console.log("University: ", student.university)
}

// 1. Add
function addStudent(name, university, course){
    const students = readStudents()
    const newStudent = {
        id: Date.now(),
        name: name,
        university: university,
        course: course
    }
    students.push(newStudent)
    saveStudents(students)
    console.log("Student Added Successfully")
    return newStudent
}

// 2. View all students
function viewStudent(){
    const students = readStudents()
    if(students.length === 0){
        console.log("No Student Found")
        return
    }
    console.log("------Student List------")
    students.forEach((student)=>{
        printStudent(student)
        console.log("------------------------")
    })
}

// 3. Search
function searchStudent(id){
    const students = readStudents()
    const student = students.find((s) => s.id === id)
    if(!student){
        console.log("No Such Student Found")
        return null
    }
    console.log("------Student Found------")
    printStudent(student)
    return student
}

// 4. Delete
function deleteStudent(id){
    const students = readStudents()
    const filteredStudents = students.filter((student) => student.id !== id)
    if(filteredStudents.length === students.length){
        console.log("No Such Student Found")
        return false
    }
    saveStudents(filteredStudents)
    console.log("Student Deleted Successfully")
    return true
}

module.exports = {
    readStudents,
    addStudent,
    viewStudent,
    searchStudent,
    deleteStudent
}