// Function to safely load headers only if the div exists on the current page
function loadHeader(divId, filePath) {
    const element = document.getElementById(divId);
    if (element) {
        fetch(filePath)
            .then(response => response.text())
            .then(data => {
                element.innerHTML = data;
            })
            .catch(err => console.error("Could not load header:", err));
    }
}

loadHeader('header-home-html', 'headers/header-home.html');
loadHeader('header-register-html', 'headers/header-register.html');
loadHeader('header-login-html', 'headers/header-login.html');