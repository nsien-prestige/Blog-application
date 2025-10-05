document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#loginForm");

    const messageBox = document.createElement("p");
    messageBox.classList.add("form-message");
    form.appendChild(messageBox);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        messageBox.textContent = "";

        const email = document.querySelector("#email").value.trim();
        const password = document.querySelector("#password").value.trim();

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("token", data.user.token);
                messageBox.textContent = "Login successful! Redirecting...";
                messageBox.style.color = "green";

                setTimeout(() => {
                    window.location.href = "/blogs";
                }, 1000);
            } else {
                messageBox.textContent = data.message || "Invalid email or password.";
                messageBox.style.color = "red";
            }
        } catch (err) {
            console.error(err);
            messageBox.textContent = "Server error. Please try again later.";
            messageBox.style.color = "red";
        }
    });
});
