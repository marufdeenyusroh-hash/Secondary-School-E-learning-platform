// ==========================================
// GET DEPARTMENT FROM URL
// ==========================================

const params = new URLSearchParams(window.location.search);

let department = params.get("department");

// Default to science if no department is provided
if (!department) {
    department = "science";
}

department = department.toLowerCase();


// ==========================================
// DEPARTMENT INFORMATION
// ==========================================

const departmentInfo = {

    science: {
        name: "Science"
    },

    commercial: {
        name: "Commercial"
    },

    art: {
        name: "Art"
    }

};


// Check whether department exists

if (!departmentInfo[department]) {
    department = "science";
}


// Get selected department information

const currentDepartment = departmentInfo[department];


// ==========================================
// UPDATE PAGE TITLE
// ==========================================

document.title = `${currentDepartment.name} Login`;


// ==========================================
// UPDATE LEFT SIDE HEADING
// ==========================================

document.getElementById("departmentTitle").innerHTML =
    `Level Up<br>Your ${currentDepartment.name} Skills.`;


// ==========================================
// PASSWORD VISIBILITY
// ==========================================

function togglePassword(id) {

    const passwordInput = document.getElementById(id);

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

    } else {

        passwordInput.type = "password";

    }
}


// ==========================================
// SHOW REGISTER FORM
// ==========================================

function showRegister(event) {

    if (event) {
        event.preventDefault();
    }

    document.getElementById("loginForm").style.display = "none";

    document.getElementById("registerForm").style.display = "block";
}


// ==========================================
// SHOW LOGIN FORM
// ==========================================

function showLogin(event) {

    if (event) {
        event.preventDefault();
    }

    document.getElementById("registerForm").style.display = "none";

    document.getElementById("loginForm").style.display = "block";
}
// ==========================================
// HASH PASSWORD
// ==========================================

async function hashPassword(password) {

    const encoder = new TextEncoder();

    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        data
    );

    const hashArray = Array.from(
        new Uint8Array(hashBuffer)
    );

    const hashHex = hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    return hashHex;

}

// ==========================================
// REGISTER
// ==========================================

async function register()  {

    const name =
        document.getElementById("regName").value.trim();
    const username =
    document.getElementById("regUsername").value.trim();
    const school =
        document.getElementById("regSchool").value.trim();

    const gender =
        document.getElementById("regGender").value;
    const password =
        document.getElementById("regPassword").value;

    const confirmPassword =
        document.getElementById("regConfirmPassword").value;


    // Check fields

    if (
    !name ||
    !username ||
    !school ||
    !gender ||
    !password ||
    !confirmPassword
    ){

        alert("Please complete all fields.");

        return;
    }


    // Check passwords

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;
    }
    const hashedPassword = await hashPassword(password);


    // Get existing users

    let users =
        JSON.parse(localStorage.getItem("learningUsers")) || [];


    // Check whether same name already exists

    const existingUser = users.find(user => {

    if (!user.username) {
        return false;
    }

    return user.username.toLowerCase() === username.toLowerCase();

});

    if (existingUser) {

        alert("Username already exists.");

        return;
    }


    // Create new user

    const user = {

    id: Date.now().toString(),

    name: name,

    username: username,

    school: school,

    gender: gender,

    password: hashedPassword,

    department: department,

};


    // Add user

    users.push(user);


    // Save users

    localStorage.setItem(
        "learningUsers",
        JSON.stringify(users)
    );


    alert("Registration successful!");

    showLogin();
}


// ==========================================
// LOGIN
// ==========================================

// ==========================================
// LOGIN
// ==========================================

async function login() {

    const username =
        document.getElementById("loginUsername").value.trim();

    const password =
        document.getElementById("loginPassword").value;

    // Check fields first
    if (!username || !password) {

        alert("Please fill out all fields.");

        return;
    }

    // Hash entered password
    const hashedPassword =
        await hashPassword(password);

    // Get existing users
    const users =
        JSON.parse(
            localStorage.getItem("learningUsers")
        ) || [];

    // Find matching user
    const user = users.find(storedUser => {

        // Ignore old users without username
        if (!storedUser.username) {
            return false;
        }

        return (
            storedUser.username.toLowerCase() ===
            username.toLowerCase() &&

            storedUser.password ===
            hashedPassword
        );

    });

    // User not found
    if (!user) {

        alert("Invalid username or password.");

        return;
    }

    // Check department
    if (user.department !== department) {

        alert(
            `This account belongs to the ${user.department} department.`
        );

        return;
    }

    // Save logged-in user
    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

    // Go to dashboard
    window.location.href = "dashboard.html";
}


// ==========================================
// BACK TO HOME
// ==========================================

function goHome() {

    window.location.href = "index.html";

}