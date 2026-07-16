const students = [
    {
        id: 101,
        name: "Sumit Kadam",
        batch: "CO-2026",
        courses: [
            "JavaScript",
            "HTML & CSS",
            "Node.js"
        ],
        announcements: [
            "JavaScript submission on Friday.",
            "HTML Practical Exam next Monday.",
            "Node.js Lab starts from 10 AM."
        ]
    },

    {
        id: 102,
        name: "Atharva Pote",
        batch: "CO-2026",
        courses: [
            "Python",
            "Database",
            "Java"
        ],
        announcements: [
            "Python Quiz tomorrow.",
            "Database project due next week.",
            "Java Viva on Wednesday."
        ]
    },

    {
        id: 103,
        name: "Sujal Lad",
        batch: "IT-2026",
        courses: [
            "React",
            "JavaScript",
            "MongoDB"
        ],
        announcements: [
            "React Workshop on Saturday.",
            "JavaScript Mini Project submission.",
            "MongoDB Practical on Friday."
        ]
    },

    {
        id: 104,
        name: "Tejas Modak",
        batch: "CO-2026",
        courses: [
            "C Programming",
            "Data Structures",
            "Operating System"
        ],
        announcements: [
            "C Programming test tomorrow.",
            "Data Structures Assignment 3 uploaded.",
            "Operating System notes available."
        ]
    },

    {
        id: 105,
        name: "Raj Pawar",
        batch: "IT-2026",
        courses: [
            "Machine Learning",
            "Python",
            "Cloud Computing"
        ],
        announcements: [
            "Machine Learning Lab starts Monday.",
            "Python Coding Competition next week.",
            "Cloud Computing seminar at 2 PM."
        ]
    }
];
const fakeAPI = (data, delay) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(data);
        }, delay);
    });
};
async function loadDashboard() {

    const studentId = Number(document.getElementById("studentId").value);

    if (!studentId) {
        alert("Please Enter Student ID");
        return;
    }

    const student = students.find(s => s.id === studentId);

    if (!student) {
        alert("Student Not Found");

        document.getElementById("name").textContent = "";
        document.getElementById("batch").textContent = "";
        document.getElementById("id").textContent = "";
        document.getElementById("courseList").innerHTML = "";
        document.getElementById("announcementList").innerHTML = "";

        return;
    }

    try {

        const studentDetails = await fakeAPI(student, 1000);
        const courseDetails = await fakeAPI(student.courses, 1000);
        const announcementDetails = await fakeAPI(student.announcements, 1000);

        // Student Details
        document.getElementById("name").textContent = studentDetails.name;
        document.getElementById("batch").textContent = studentDetails.batch;
        document.getElementById("id").textContent = studentDetails.id;

        const courseList = document.getElementById("courseList");
        courseList.innerHTML = "";

        courseDetails.forEach(course => {
            const li = document.createElement("li");
            li.textContent = course;
            courseList.appendChild(li);
        });

        const announcementList = document.getElementById("announcementList");
        announcementList.innerHTML = "";

        announcementDetails.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            announcementList.appendChild(li);
        });

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
}