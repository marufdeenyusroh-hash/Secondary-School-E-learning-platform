// ==========================================
// GET CURRENT USER
// ==========================================

const currentUser = getCurrentUser();


// ==========================================
// LOGIN PROTECTION
// ==========================================

if (!currentUser) {

    window.location.href =
        "login.html?department=science";

}


// ==========================================
// DEPARTMENT
// ==========================================

let department =
    currentUser.department || "science";

department =
    department.toLowerCase();


// ==========================================
// DEPARTMENT SETTINGS
// ==========================================

const departments = {

    science: {

        name: "Science",

        icon: "✦",

        description:
            "Access your curated Science study materials and progress trackers.",

        videoDescription:
            "Watch Physics, Chemistry, and Biology lessons explained clearly.",

        notesDescription:
            "Read detailed Science notes and study materials.",

        pastQuestionsDescription:
            "Practice Physics, Chemistry, Biology, Mathematics and English past questions.",

        quizDescription:
            "Test your knowledge with interactive Science quizzes.",

        video: "video.html",

        notes: "notes.html",

        pastQuestions: "pastquestion.html",

        quiz: "quiz.html"

    },


    commercial: {

        name: "Commercial",

        icon: "📊",

        description:
            "Access your curated Commercial study materials and progress trackers.",

        videoDescription:
            "Watch Accounting, Commerce, Economics and other Commercial lessons.",

        notesDescription:
            "Read detailed Commercial notes and study materials.",

        pastQuestionsDescription:
            "Practice Commercial past examination questions.",

        quizDescription:
            "Test your knowledge with interactive Commercial quizzes.",

        video: "video.html",

        notes: "notes.html",

        pastQuestions: "pastquestion.html",

        quiz: "quiz.html"

    },


    art: {

        name: "Art",

        icon: "✦",

        description:
            "Access your curated Art study materials and tracking tools.",

        videoDescription:
            "Watch Art-related subjects explained in simple and clear lessons.",

        notesDescription:
            "Read detailed Art notes and study materials.",

        pastQuestionsDescription:
            "Practice Art past examination questions.",

        quizDescription:
            "Test your knowledge with interactive Art quizzes.",

        video: "video.html",

        notes: "notes.html",

        pastQuestions: "pastquestion.html",

        quiz: "quiz.html"

    }

};


// ==========================================
// CHECK DEPARTMENT
// ==========================================

if (!departments[department]) {

    department = "science";

}


// Get department data

const data =
    departments[department];


// ==========================================
// PAGE TITLE
// ==========================================

document.title =
    `${data.name} Dashboard`;


// ==========================================
// WELCOME MESSAGE
// ==========================================

document.getElementById("welcome").textContent =
    `Welcome, ${currentUser.name || "Student"}`;

document.getElementById("dashboardDescription").textContent =
    data.description;


// ==========================================
// SIDEBAR BRAND
// ==========================================

document.getElementById("brandIcon").textContent =
    data.icon;

document.getElementById("brandName").textContent =
    `${data.name} Hub`;


// ==========================================
// CARD DESCRIPTIONS
// ==========================================

document.getElementById(
    "videoDescription"
).textContent =
    data.videoDescription;


document.getElementById(
    "notesDescription"
).textContent =
    data.notesDescription;


document.getElementById(
    "pastQuestionsDescription"
).textContent =
    data.pastQuestionsDescription;


document.getElementById(
    "quizDescription"
).textContent =
    data.quizDescription;


// ==========================================
// CARD LINKS
// ==========================================

document.getElementById(
    "videoLink"
).href =
    data.video;


document.getElementById(
    "notesLink"
).href =
    data.notes;


document.getElementById(
    "pastQuestionsLink"
).href =
    data.pastQuestions;


document.getElementById(
    "quizLink"
).href =
    data.quiz;


// ==========================================
// LOGOUT
// ==========================================

function logout() {

logoutUser();
    window.location.href =
        `login.html?department=${department}`;

}


// ==========================================
// BACK TO PORTAL
// ==========================================

function goHome(event) {

    if (event) {

        event.preventDefault();

    }

    window.location.href =
        "index.html";

}