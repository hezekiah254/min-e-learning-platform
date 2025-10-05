// ===== Course Data =====
const courses = [
  {
    id: 1,
    title: "Introduction to JavaScript",
    description: "Learn the basics of JavaScript, including variables, functions, and loops.",
    lessons: ["Variables", "Functions", "Loops", "DOM Manipulation"]
  },
  {
    id: 2,
    title: "HTML & CSS Fundamentals",
    description: "Master the foundation of web development: HTML structure and CSS styling.",
    lessons: ["HTML Basics", "CSS Selectors", "Flexbox", "Responsive Design"]
  },
  {
    id: 3,
    title: "Python for Beginners",
    description: "Start your journey with Python programming and build small projects.",
    lessons: ["Syntax", "Data Types", "If Statements", "Loops"]
  }
];

// ===== DOM Elements =====
const courseList = document.getElementById("course-list");
const courseDetail = document.getElementById("course-detail");
const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const lessonList = document.getElementById("lesson-list");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const completeBtn = document.getElementById("complete-btn");
const backBtn = document.getElementById("back-btn");

let currentCourse = null;
let completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];

// ===== Render All Courses =====
function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach(course => {
    const card = document.createElement("div");
    card.classList.add("course-card");
    if (completedCourses.includes(course.id)) card.classList.add("completed");

    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description.substring(0, 70)}...</p>
      <button onclick="viewCourse(${course.id})">View Details</button>
    `;

    courseList.appendChild(card);
  });
}

// ===== View Course Details =====
function viewCourse(id) {
  currentCourse = courses.find(c => c.id === id);
  courseTitle.textContent = currentCourse.title;
  courseDescription.textContent = currentCourse.description;

  // Lessons
  lessonList.innerHTML = "";
  currentCourse.lessons.forEach((lesson, index) => {
    const li = document.createElement("li");
    li.textContent = lesson;
    lessonList.appendChild(li);
  });

  // Progress bar
  updateProgress();

  courseList.classList.add("hidden");
  courseDetail.classList.remove("hidden");
}

// ===== Update Progress =====
function updateProgress() {
  const isCompleted = completedCourses.includes(currentCourse.id);
  progressBar.style.width = isCompleted ? "100%" : "60%";
  progressText.textContent = isCompleted
    ? "Course Completed ✅"
    : "Progress: 60% (Keep going!)";
}

// ===== Mark Course Completed =====
completeBtn.addEventListener("click", () => {
  if (!completedCourses.includes(currentCourse.id)) {
    completedCourses.push(currentCourse.id);
    localStorage.setItem("completedCourses", JSON.stringify(completedCourses));
    alert(`${currentCourse.title} marked as completed!`);
  }
  renderCourses();
  courseDetail.classList.add("hidden");
  courseList.classList.remove("hidden");
});

// ===== Back to Courses =====
backBtn.addEventListener("click", () => {
  courseDetail.classList.add("hidden");
  courseList.classList.remove("hidden");
});

// ===== Initialize Page =====
renderCourses();
