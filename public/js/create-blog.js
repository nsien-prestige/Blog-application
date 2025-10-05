document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#createBlogForm");

  if (!form) {
    console.error("Create Blog form not found!");
    return;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = document.querySelector("#title").value.trim();
    const body = document.querySelector("#body").value.trim();
    const description = document.querySelector("#description").value.trim();
    const tags = document.querySelector("#tags").value
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag);

    const token = localStorage.getItem("token");

    if (!token) {
      alert("You must be logged in to create a blog.");
      window.location.href = "/login";
      return;
    }

    try {
      const response = await fetch("/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          body,
          description,
          tags,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(" Blog created successfully!");

        form.reset();
        window.location.href = "/blogs";

      } else if (data.message === "Invalid token" || data.message === "jwt expired") {

        alert("Session expired. Please log in again.");

        localStorage.removeItem("token");
        window.location.href = "/login";
        
      } else {
        alert(data.message || "Error creating blog. Please try again.");
      }
    } catch (error) {

      console.error("Error creating blog:", error);
      alert("Server error. Please try again later.");
    }
  });
});
