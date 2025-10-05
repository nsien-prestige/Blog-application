document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const createBtn = document.getElementById('createBlogBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (token) {
        createBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'inline-block';
    }

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.reload();
    });

    loadBlogs();

    async function loadBlogs() {
        try {
            const res = await fetch('/api/blogs');
            const data = await res.json();

            const container = document.getElementById('blogs-container');
            container.innerHTML = '';

            if (data.blogs.length === 0) {
                container.innerHTML = '<p>No blogs available yet.</p>';
                return;
            }

            data.blogs.forEach(blog => {
                const div = document.createElement('div');
                div.classList.add('blog-card');

                div.innerHTML = `
                    <h2>${blog.title}</h2>
                    <p>${blog.description}</p>
                    <p class="meta">By ${blog.author?.first_name || 'Anonymous'} ${blog.author?.last_name || ''}</p>
                    <p class="meta">${blog.reading_time}</p>
                    ${token && blog.author?._id === parseJwt(token).id ? `
                        <div class="blog-actions">
                            <button class="btn small edit" data-id="${blog._id}">Edit</button>
                            <button class="btn small delete" data-id="${blog._id}">Delete</button>
                        </div>` : ''
                    }
                `;

                container.appendChild(div);
            });

            if (token) attachActionListeners();
        } catch (err) {
            console.error(err);
            document.getElementById('blogs-container').innerHTML = '<p>Error loading blogs.</p>';
        }
    }

    // Attach edit/delete event listeners
    function attachActionListeners() {
        const editBtns = document.querySelectorAll('.edit');
        const deleteBtns = document.querySelectorAll('.delete');

        editBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                window.location.href = `/edit-blog/${id}`;
            });
        });

        deleteBtns.forEach(btn => {
            btn.addEventListener('click', async () => {
                const id = btn.getAttribute('data-id');
                if (confirm('Delete this blog?')) {
                    await fetch(`/api/blogs/${id}`, {
                        method: 'DELETE',
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                    loadBlogs();
                }
            });
        });
    }

    function parseJwt(token) {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch (e) {
            return null;
        }
    }
});
