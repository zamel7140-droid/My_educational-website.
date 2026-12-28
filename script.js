// ========================================
// Check Login
// ========================================

const isLoggedIn =
    localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {

    window.location.href =
        "login.html";
}


// ========================================
// Courses Data
// ========================================

const courses = [

    {
        id: 1,
        title: "Complete Web Development",
        category: "Programming",
        instructor: "Ahmed Mohamed",
        lessons: 45,
        students: 1250,
        icon: "💻"
    },

    {
        id: 2,
        title: "JavaScript From Zero to Hero",
        category: "Programming",
        instructor: "Ahmed Mohamed",
        lessons: 38,
        students: 980,
        icon: "⚡"
    },

    {
        id: 3,
        title: "UI/UX Design Fundamentals",
        category: "Design",
        instructor: "Sarah Ali",
        lessons: 30,
        students: 850,
        icon: "🎨"
    },

    {
        id: 4,
        title: "Graphic Design Masterclass",
        category: "Design",
        instructor: "Sarah Ali",
        lessons: 35,
        students: 720,
        icon: "🖌️"
    },

    {
        id: 5,
        title: "Business Management",
        category: "Business",
        instructor: "Omar Hassan",
        lessons: 28,
        students: 650,
        icon: "📊"
    },

    {
        id: 6,
        title: "Digital Marketing",
        category: "Marketing",
        instructor: "Omar Hassan",
        lessons: 32,
        students: 1100,
        icon: "📢"
    }

];


// ========================================
// Display Courses
// ========================================

const courseContainer =
    document.getElementById(
        "courseContainer"
    );


function displayCourses(
    coursesToShow
) {

    courseContainer.innerHTML = "";


    if (coursesToShow.length === 0) {

        courseContainer.innerHTML = `
            <p>
                No courses found.
            </p>
        `;

        return;
    }


    coursesToShow.forEach(
        function(course) {

            const card =
                document.createElement("div");

            card.className =
                "course-card";


            card.innerHTML = `

                <div class="course-image">
                    ${course.icon}
                </div>

                <div class="course-info">

                    <div class="course-category">
                        ${course.category}
                    </div>

                    <h3>
                        ${course.title}
                    </h3>

                    <p>
                        Learn with
                        ${course.instructor}
                        and improve your skills.
                    </p>

                    <div class="course-details">

                        <span>
                            📚 ${course.lessons} Lessons
                        </span>

                        <span>
                            👥 ${course.students}
                        </span>

                    </div>

                    <button
                        class="start-btn"
                        onclick="startCourse('${course.title}')"
                    >
                        Start Learning
                    </button>

                </div>

            `;


            courseContainer.appendChild(
                card
            );

        }
    );
}


displayCourses(courses);


// ========================================
// Search Courses
// ========================================

const searchInput =
    document.getElementById(
        "searchInput"
    );


searchInput.addEventListener(
    "input",
    function() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        const filtered =
            courses.filter(
                function(course) {

                    return (

                        course.title
                            .toLowerCase()
                            .includes(search)

                        ||

                        course.category
                            .toLowerCase()
                            .includes(search)

                        ||

                        course.instructor
                            .toLowerCase()
                            .includes(search)

                    );

                }
            );


        displayCourses(filtered);

    }
);


// ========================================
// Categories
// ========================================

const categoryButtons =
    document.querySelectorAll(
        ".category-btn"
    );


categoryButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                const category =
                    button.dataset.category;


                if (category === "All") {

                    displayCourses(courses);

                    return;
                }


                const filtered =
                    courses.filter(
                        function(course) {

                            return (
                                course.category ===
                                category
                            );

                        }
                    );


                displayCourses(filtered);

            }
        );

    }
);


// ========================================
// Start Course
// ========================================

function startCourse(courseName) {

    alert(
        "You selected: " +
        courseName +
        "\n\nThe course page will be added in the next version."
    );

}


// ========================================
// Logout
// ========================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


logoutBtn.addEventListener(
    "click",
    function() {

        localStorage.removeItem(
            "isLoggedIn"
        );

        localStorage.removeItem(
            "userEmail"
        );


        window.location.href =
            "login.html";

    }
);

