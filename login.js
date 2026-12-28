const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const correctEmail =
        "student@learnhub.com";

    const correctPassword =
        "123456";


    if (
        email === correctEmail &&
        password === correctPassword
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        localStorage.setItem(
            "userEmail",
            email
        );

        message.textContent =
            "Login successful!";
        message.style.color = "#16a34a";


        setTimeout(function() {

            window.location.href =
                "index.html";

        }, 700);

    } else {

        message.textContent =
            "Invalid email or password.";

        message.style.color =
            "#dc2626";
    }

});