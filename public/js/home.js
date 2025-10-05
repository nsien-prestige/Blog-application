document.addEventListener("DOMContentLoaded", () => {
  const createBlogLink = document.getElementById("createBlogNav");

  if (createBlogLink) {
    createBlogLink.addEventListener("click", (e) => {
      const token = localStorage.getItem("token");
      if (!token) {
        e.preventDefault();
        window.location.href = "/login";
      }
    });
  }
});
