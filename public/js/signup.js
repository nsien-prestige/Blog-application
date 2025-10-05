document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".auth-form");

    const messageBox = document.createElement("p");
    messageBox.classList.add("form-message");
    form.appendChild(messageBox);

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        messageBox.textContent = ""; 

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok) {
                if (result.user && result.user.token) {
                    localStorage.setItem("token", result.token);
                }

                messageBox.textContent = "Signup successful! Redirecting...";
                messageBox.style.color = "green";

                setTimeout(() => {
                    window.location.href = "/blogs";
                }, 1000);

            } else {
                messageBox.textContent = result.message || "Signup failed. Please try again.";
                messageBox.style.color = "red";
            }
        } catch (err) {
            messageBox.textContent = "Server error. Please try again later.";
            messageBox.style.color = "red";
        }
    });
});
