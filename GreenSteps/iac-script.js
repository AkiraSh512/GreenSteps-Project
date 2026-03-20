const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();
    let message = "";

    if (hour < 12) {
        message = "Good Morning";
    } else if (hour < 18) {
        message = "Good Afternoon";
    } else {
        message = "Good Evening";
    }

    greeting.textContent = message + ", welcome to GreenSteps!";
}

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const output = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            output.textContent = "Please fill in all fields.";
            output.style.color = "red";
            return;
        }

        if (!email.includes("@")) {
            output.textContent = "Enter a valid email.";
            output.style.color = "red";
            return;
        }

        output.textContent = "Message sent successfully!";
        output.style.color = "green";
    });
}