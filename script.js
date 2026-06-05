let studentData = {};
let enrolledCourses = [];

function registerStudent() {

    const name = document.getElementById("name").value;
    const studentId = document.getElementById("studentId").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(name === "" || studentId === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    studentData = {
        name,
        studentId,
        email,
        password
    };

    alert("Registration Successful!");
}

function loginStudent() {

    const loginId = document.getElementById("loginId").value;
    const loginPassword = document.getElementById("loginPassword").value;

    if(
        loginId === studentData.studentId &&
        loginPassword === studentData.password
    ) {
        document.getElementById("loginMessage").innerHTML =
            "Login Successful!";

        document.getElementById("courseSection")
            .classList.remove("hidden");
    }
    else {
        document.getElementById("loginMessage").innerHTML =
            "Invalid Student ID or Password";
    }
}

function enrollCourse() {

    const course =
        document.getElementById("course").value;

    if(!enrolledCourses.includes(course)) {

        enrolledCourses.push(course);

        const li = document.createElement("li");
        li.textContent = course;

        document.getElementById("courseList")
            .appendChild(li);

        alert("Course Enrolled Successfully!");
    }
    else {
        alert("Already Enrolled in this Course");
    }
}