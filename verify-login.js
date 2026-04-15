// const loginForm = document.getElementById("loginForm");

// loginForm.addEventListener("submit", function(event) {
//     event.preventDefault(); // Prevents the page from refreshing

//     const user = document.getElementById("username").value;
//     const pass = document.getElementById("password").value;

//     // Check hardcoded admin user
//     if (user === "admin" && pass === "123") {
//         alert("Login Successful!");
//         // Store logged-in user in session storage
//         localStorage.setItem("currentUser", "admin");
//         window.location.href = "admin-dashboard.html"; // Admin goes to admin dashboard
//         return;
//     }
    
//     // Check registered users from localStorage
//     let users = JSON.parse(localStorage.getItem("users")) || [];
//     let userFound = users.find(u => u.username === user && u.password === pass);
    
//     if (userFound) {
//         alert("Login Successful!");
//         // Store logged-in user in local storage
//         localStorage.setItem("currentUser", user);
//         window.location.href = "dashboard.html";
//     } else {
//         alert("Invalid username or password.");
//     }
// });
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "123") {
        localStorage.setItem("currentUser", "admin");
        window.location.href = "admin-dashboard.html"; // Routing to your existing admin dashboard
        return;
    }
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let userFound = users.find(u => u.username === user && u.password === pass);
    
    if (userFound) {
        localStorage.setItem("currentUser", user);
        window.location.href = "dashboard.html"; // Routing to the new mockup dashboard
    } else {
        alert("Invalid username or password.");
    }
});