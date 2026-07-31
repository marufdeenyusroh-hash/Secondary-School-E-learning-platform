// ==========================================
// STORAGE.JS
// Centralized Local Storage Functions
// ==========================================

// Keys
const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

// Get all users
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Save all users
function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Save one user
function saveUser(user) {

    const users = getUsers();

    users.push(user);

    saveUsers(users);
}

// Find a user
function findUser(name) {

    const users = getUsers();

    return users.find(user =>
        user.name.toLowerCase() === name.toLowerCase()
    );
}

// Save current login
function setCurrentUser(user) {

    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
    );
}

// Get logged in user
function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem(CURRENT_USER_KEY)
    );
}

// Logout
function logoutUser() {

    localStorage.removeItem(CURRENT_USER_KEY);
}