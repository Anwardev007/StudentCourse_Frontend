


const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const logoutBtn = document.getElementById("logoutBtn");
const userName = document.getElementById("userName");

fetch("http://127.0.0.1:5000/api/auth/session", {
    credentials: "include"
})
    .then(res => res.json())
    .then(data => {

        if (data.loggedIn) {

            if (loginLink) loginLink.style.display = "none";
            if (registerLink) registerLink.style.display = "none";
            if (logoutBtn) logoutBtn.style.display = "inline-block";

            if (userName) {
                userName.style.display = "inline-block";
                userName.textContent = "Welcome, " + data.user.name;
            }

        } else {

            if (loginLink) loginLink.style.display = "inline-block";
            if (registerLink) registerLink.style.display = "inline-block";
            if (logoutBtn) logoutBtn.style.display = "none";

            if (userName) userName.style.display = "none";

        }

    });





const regForm = document.getElementById("registrationForm");

if (regForm) {

    regForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const department = document.getElementById("department").value;
        const gender = document.querySelector('input[name="gender"]:checked')?.value;

        const response = await fetch("http://127.0.0.1:5000/api/auth/register", {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name,
                email,
                password,
                gender,
                department
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            window.location.href = "login.html";
        }

    });

}





const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const response = await fetch("http://127.0.0.1:5000/api/auth/login", {

            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            window.location.href = "courses.html";
        }

    });

}





if (logoutBtn) {

    logoutBtn.addEventListener("click", async () => {

        await fetch("http://127.0.0.1:5000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        alert("Logged out successfully");

        window.location.href = "login.html";

    });

}



const addBtn = document.getElementById("addCourses");

if (addBtn) {

    addBtn.addEventListener("click", async () => {

        const selected = document.querySelectorAll("input[type='checkbox']:checked");

        if (selected.length === 0) {
            alert("Please select at least one course");
            return;
        }

        for (const course of selected) {

            await fetch("http://127.0.0.1:5000/api/courses/add", {

                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",

                body: JSON.stringify({
                    courseName: course.value
                })

            });

        }

        alert("Courses added successfully");

    });

}




const courseList = document.getElementById("courseList");
const emptyMessage = document.getElementById("emptyMessage");

if (courseList) {

    fetch("http://127.0.0.1:5000/api/courses/", {
        credentials: "include"
    })
        .then(res => {


            if (res.status === 401) {
                alert("Please login first");
                window.location.href = "login.html";
                return;
            }

            return res.json();

        })
        .then(courses => {

            courseList.innerHTML = "";

            const courseCount = document.getElementById("courseCount");

            if (!courses || courses.length === 0) {

                emptyMessage.style.display = "block";

                if (courseCount) {
                    courseCount.textContent = "You enrolled in 0 courses";
                }

                return;
            }

            emptyMessage.style.display = "none";

            if (courseCount) {
                courseCount.textContent = `You enrolled in ${courses.length} course(s)`;
            }

            courses.forEach(course => {
                console.log("course", course)

                let image = "";

                if (course.courseName === "Web Development") {
                    image = "./images/web_Development.jfif";
                }
                else if (course.courseName === "Data Science") {
                    image = "./images/Data_Science.jfif";
                }
                else if (course.courseName === "Cyber Security") {
                    image = "./images/Cyber_Security.jfif";
                }
                else {
                    image = "./images/AI.jfif";
                }

                const card = document.createElement("div");

                card.className = "mycourse-card";

                card.innerHTML = `
                     <img src="${image}">
                     <h3>${course.courseName}</h3>
                     <div class="course-actions">
                     <button onclick="editCourse('${course._id}', '${course.courseName}')">Edit</button>
                    <button class="delete-btn" onclick="deleteCourse('${course._id}')">Delete</button>
                  </div>
                          `;

                courseList.appendChild(card);

            });

        });

}


async function editCourse(id, oldName) {

    const newName = prompt("Update course name:", oldName);

    if (!newName || newName.trim() === "") {
        return;
    }

    const response = await fetch(`http://127.0.0.1:5000/api/courses/${id}`, {

        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",

        body: JSON.stringify({
            courseName: newName
        })

    });

    const data = await response.json();

    alert(data.message);

    location.reload();

}


async function deleteCourse(id) {

    const response = await fetch(`http://127.0.0.1:5000/api/courses/${id}`, {

        method: "DELETE",
        credentials: "include"

    });

    const data = await response.json();

    alert(data.message);

    location.reload();

}

const protectedPages = ["courses.html", "mycourses.html"];
const currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage)) {

    fetch("http://127.0.0.1:5000/api/auth/session", {
        credentials: "include"
    })
        .then(res => res.json())
        .then(data => {

            if (!data.loggedIn) {
                alert("Please login first");
                window.location.href = "login.html";
            }

        });

}






const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || message === "") {

            alert("Please fill in all fields before submitting.");

        } else {

            alert("Thank you " + name + "! Your message has been sent successfully.");
            contactForm.reset();

        }

    });

}

