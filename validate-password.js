// const regForm = document.getElementById("registrationForm"); // Add this ID to your <form>
// const usernameInput = document.getElementById("username");
// const password = document.getElementById("pswrd");
// const confirmPassword = document.getElementById("pswrd-repeat");

// function validatePassword() {
//   if (password.value !== confirmPassword.value) {
//     confirmPassword.setCustomValidity("Passwords do not match");
//   } else {
//     confirmPassword.setCustomValidity(''); 
//   }
// }

// password.onkeyup = validatePassword;
// confirmPassword.onkeyup = validatePassword;

// // Check everything when they click Submit
// regForm.addEventListener("submit", function(event) {
//     event.preventDefault(); // Prevent actual form submission to a server
    
//     // Validate fields are not empty
//     const username = usernameInput.value.trim();
//     const pwd = password.value.trim();
    
//     if (!username) {
//         alert("Please enter a username");
//         return;
//     }
    
//     if (!pwd) {
//         alert("Please enter a password");
//         return;
//     }
    
//     if (pwd !== confirmPassword.value.trim()) {
//         alert("Passwords do not match");
//         return;
//     }
    
//     // Get existing users from localStorage
//     let users = JSON.parse(localStorage.getItem("users")) || [];
    
//     // Check if username already exists
//     if (users.some(user => user.username === username)) {
//         alert("Username already exists. Please choose a different username.");
//         return;
//     }
    
//     // Add new user
//     users.push({ username: username, password: pwd });
//     localStorage.setItem("users", JSON.stringify(users));
    
//     // If setCustomValidity has a message, the browser stops the submit automatically.
//     // If it reaches here, the passwords match!
//     alert("Registration Successful! Now please login.");
//     window.location.href = "login.html"; 
// });
const regForm = document.getElementById("registrationForm");
const password = document.getElementById("pswrd");
const confirmPassword = document.getElementById("pswrd-repeat");

function validatePassword() {
  if (password.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("Passwords do not match");
  } else {
    confirmPassword.setCustomValidity(''); 
  }
}

password.onkeyup = validatePassword;
confirmPassword.onkeyup = validatePassword;

regForm.addEventListener("submit", function(event) {
    event.preventDefault(); 
    
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const pwd = password.value.trim();
    
    if (pwd !== confirmPassword.value.trim()) {
        alert("Passwords do not match");
        return;
    }
    
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    if (users.some(user => user.username === username)) {
        alert("Username already exists. Please choose a different username.");
        return;
    }
    
    users.push({ username: username, email: email, password: pwd });
    localStorage.setItem("users", JSON.stringify(users));
    
    alert("Registration Successful! Now please login.");
    window.location.href = "login.html"; 
});