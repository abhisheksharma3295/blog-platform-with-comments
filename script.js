// public/js/script.js

const blogsContainer =
document.getElementById("blogs");

let blogs =
JSON.parse(localStorage.getItem("blogs")) || [];

/* LOAD BLOGS */

function loadBlogs(){

    blogsContainer.innerHTML = "";

    blogs.forEach((blog,index)=>{

        blogsContainer.innerHTML += `

        <div class="blog-card">

        <h2>${blog.title}</h2>

        <p>${blog.content}</p>

        <button onclick="deleteBlog(${index})">
        Delete
        </button>

        <div class="comment-box">

        <input
        type="text"
        id="comment-${index}"
        placeholder="Write Comment">

        <button onclick="addComment(${index})">
        Add Comment
        </button>

        <div id="comments-${index}">
        ${loadComments(blog.comments)}
        </div>

        </div>

        </div>

        `;
    });
}

/* LOAD COMMENTS */

function loadComments(comments){

    if(!comments) return "";

    let allComments = "";

    comments.forEach(comment=>{

        allComments += `

        <div class="comment">
        ${comment}
        </div>

        `;
    });

    return allComments;
}

/* ADD BLOG */

function addBlog(){

    const title =
    document.getElementById("blogTitle").value;

    const content =
    document.getElementById("blogContent").value;

    if(title === "" || content === ""){

        alert("Please Fill All Fields");

        return;
    }

    const newBlog = {

        title:title,
        content:content,
        comments:[]
    };

    blogs.push(newBlog);

    localStorage.setItem(
    "blogs",
    JSON.stringify(blogs)
    );

    document.getElementById("blogTitle").value = "";
    document.getElementById("blogContent").value = "";

    loadBlogs();

    alert("Blog Published Successfully");
}

/* DELETE BLOG */

function deleteBlog(index){

    blogs.splice(index,1);

    localStorage.setItem(
    "blogs",
    JSON.stringify(blogs)
    );

    loadBlogs();
}

/* ADD COMMENT */

function addComment(index){

    const commentInput =
    document.getElementById(`comment-${index}`);

    const comment =
    commentInput.value;

    if(comment === ""){

        alert("Write Something");

        return;
    }

    blogs[index].comments.push(comment);

    localStorage.setItem(
    "blogs",
    JSON.stringify(blogs)
    );

    loadBlogs();
}

/* LOGIN */

function openLogin(){

    document.getElementById("loginModal")
    .style.display = "flex";
}

function login(){

    alert("Login Successful");

    document.getElementById("loginModal")
    .style.display = "none";
}

/* REGISTER */

function openRegister(){

    document.getElementById("registerModal")
    .style.display = "flex";
}

function register(){

    alert("Registration Successful");

    document.getElementById("registerModal")
    .style.display = "none";
}

/* CLOSE MODAL */

window.onclick = function(e){

    if(e.target.classList.contains("modal")){

        e.target.style.display = "none";
    }
}

/* INITIAL LOAD */

loadBlogs();