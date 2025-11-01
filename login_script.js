document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("auth-form");
    const formTitle = document.getElementById("form-title");
    const toggleText = document.getElementById("toggle-text");
    const message = document.getElementById("message");

    let isSignUp = false;

    // Create and attach the toggle link only once
    let toggleLink = document.createElement("a");
    toggleLink.href = "#";
    toggleLink.innerText = "Sign Up";
    toggleLink.id = "toggle-link";
    toggleText.appendChild(toggleLink); // Append the link once

    toggleLink.addEventListener("click", function (event) {
        event.preventDefault();
        isSignUp = !isSignUp;
        formTitle.innerText = isSignUp ? "Sign Up" : "Login";
        toggleLink.innerText = isSignUp ? "Login" : "Sign Up";
        toggleText.firstChild.textContent = isSignUp
            ? "Already have an account? "
            : "Don't have an account? ";
        message.innerText = "";
    });


    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();

        if (isSignUp) {
            signUp(username, password);
        } else {
            login(username, password);
        }
    });

    
    function signUp(username, password) {
        if (localStorage.getItem(username)) {
            message.innerText = "Username already exists!";
        } else {
            localStorage.setItem(username, JSON.stringify({ password }));
            message.style.color = "green";
            message.innerText = "Account created! Please login.";
            isSignUp = false;
            formTitle.innerText = "Login";
            toggleLink.innerText = "Sign Up";
            toggleText.firstChild.textContent = "Don't have an account? ";
        }
    }

    
    function login(username, password) {
        const user = JSON.parse(localStorage.getItem(username));
        if (user && user.password === password) {
            message.style.color = "green";
            message.innerText = "Login successful! Redirecting...";
            setTimeout(() => {
                window.location.href = "index.html"; 
            }, 1500);
        } else {
            message.innerText = "Invalid username or password!";
        }
    }
});
