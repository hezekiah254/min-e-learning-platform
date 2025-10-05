# 🎓 Mini E-Learning Platform

## 🧠 Overview
This **Mini E-Learning Platform** is a simple, clean web-based prototype built using **HTML**, **CSS**, and **JavaScript**.  
It allows learners to view a list of courses, explore details and lessons, track progress, and mark courses as completed — all directly in the browser.

The project is perfect for beginners learning front-end development or anyone building an AI-assisted prototype for an e-learning system.

---

## ✨ Features
- 🏠 **Home Page** – Displays a dynamic list of courses.  
- 📘 **Course Detail Page** – Shows lessons and progress for the selected course.  
- ✅ **Mark as Completed** – Allows learners to mark a course as completed.  
- 💾 **Local Storage Support** – Saves completed courses locally in the browser.  
- 🖱️ **Interactive UI** – Includes button hover effects and responsive design.  
- 💡 **No Backend Required** – Everything runs purely on the client side.

---

## 🗂️ Folder Structure
mini-elearning-platform/
│
├── index.html # Main HTML file (homepage + course details)
├── style.css # Styles for layout, colors, and hover effects
├── script.js # JavaScript logic for rendering and interactivity
└── README.md # Documentation file


1. **Download or clone** this project:
   ```bash
   git clone https://github.com/yourusername/mini-elearning-platform.git
2. Open the project folder in your code editor (like VS Code).

3. Open the index.html file in your web browser.

4.  courses, open details, and mark them as completed.

5. Progress is saved automatically using LocalStorage.

🧩 How It Works

The course data (title, description, and lessons) is stored in a JavaScript array inside script.js.

When the page loads, JavaScript dynamically creates course cards on the homepage.

Clicking on a course displays its details and lessons.

When a user clicks “Mark as Completed”, that course ID is stored in localStorage.

The next time the user opens the page, their completed courses remain saved.

🧑‍💻 Technologies Used
Category	Technology	Purpose
Structure	HTML5	Defines the layout and elements
Styling	CSS3	Adds colors, hover effects, and responsiveness
Logic	JavaScript (ES6)	Handles course data and interactivity
Storage	LocalStorage API	Saves completed course data persistently
🌈 Example Use Case

A learner visits the platform, selects “Introduction to HTML”, reads the lessons, and marks the course as completed.
The progress bar updates, and even after refreshing, the completion status remains saved — showing how far they’ve come in their learning journey.

🚀 Possible Enhancements

You can make this project even better by adding:

🔐 Login & Signup functionality

🧮 A Dashboard showing progress percentage

🔍 Course Search and Filters

🧾 Quiz sections after each course

☁️ Integration with Firebase or Node.js backend
