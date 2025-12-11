class person {

    #name;

    constructor(name) {
        this.#name  = name;
    }
    getName() {
        return this.#name;
    }   
}
class student extends person {
    constructor(name, marks,course) {

        //call the parent class constructor
        super(name);

        //set your properties
        this.marks = marks;
        this.course = course;
    }
    getStatus() {
        return this.marks >= 40 ? "Pass" : "Fail";
    }
    getDetails() {
        return {
            name: this.getName(),
            course: this.course,
            marks: this.marks,
            status: this.getStatus()
        }
   }
}

class StudentManager {
    constructor() {
        this.student = [];
    }

    add(student){
        this.student.push(student);
    }
    remove(index){
        this.student.splice(index,1);
    }
    getAll(){
        return this.student;
    }
}
class StudentManager {

}

const Manager = new StudentManager();
 //   UI functionality

 function addStudent() {
    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const marks = parseFloat(document.getElementById("marks").value);

    if(!name || !marks){
        alert("Please enter all field !");
        return;
    }

    const newStudent = new student(name, marks, course);
    Manager.add(newStudent);

    // re render the student

    renderTable();

    // clear the form

    clearForm();
 }
 function deleteStudent(index) {
    Manager.remove(index);
    renderTable();
 }

 function renderTable() {
    const table = document.getElementById("studentTable");

    table.innerHTML= "";

    let allStudents = Manager.getAll();

    allStudents.forEach((student, index) => {
        let details = student.getDetails();

        let eRow = `<tr>
            <td>${details.name}</td>
            <td>${details.course}</td>
            <td>${details.marks}</td>
            <td>${details.status}</td>
            <td class= "badge ${details.status === "Pass" ? "pass" : "fail"}" >${details.status}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
        </tr>`;

        table.innerHTML += eRow;
});
}

 function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("marks").value = "";    
 }
