const STORAGE_KEY = "masar_students";

// Shared helpers
function getStudents() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveStudents(students) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function showMessage(id, text, type) {
  const box = document.getElementById(id);
  box.textContent = text;
  box.className = "message " + type;
}

// 1. Register page
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  // select the course from the link, e.g. register.html?course=WEB110
  const courseSelect = document.getElementById("regCourse");
  const params = new URLSearchParams(window.location.search);
  const courseFromUrl = params.get("course");

  if (courseFromUrl) {
    courseSelect.value = courseFromUrl;
    // if the code is not in the list, go back to "Choose a course"
    if (courseSelect.value === "") {
      courseSelect.selectedIndex = 0;
    }
  }

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    const course = document.getElementById("regCourse").value;
    const comments = document.getElementById("regComments").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var gender = "";

    if (document.getElementById("regMale").checked) {
      gender = "Male";
    } else if (document.getElementById("regFemale").checked) {
      gender = "Female";
    }

    if (name === "") {
      showMessage("regMessage", "Please enter your name", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showMessage("regMessage", "Please enter a valid email", "error");
      return;
    }
    if (password.length < 6) {
      showMessage("regMessage", "Password must be at least 6 characters", "error");
      return;
    }
    if (course === "") {
      showMessage("regMessage", "Please choose a course", "error");
      return;
    }

    const students = getStudents();
    for (var i = 0; i < students.length; i++) {
      if (students[i].email === email) {
        showMessage("regMessage", "This email is already registered", "error");
        return;
      }
    }

    students.push({ name: name, email: email, password: password, course: course, gender: gender, comments: comments });
    saveStudents(students);
    registerForm.reset();
    showMessage("regMessage", "Registration successful. Welcome to MASAR!", "ok");
  });
}

// 2. Registry page
const registryBody = document.getElementById("registryBody");
const sortSelect = document.getElementById("sortSelect");

// delete by email, because the table order can be different from the saved order
function deleteStudent(email) {
  const students = getStudents();
  for (let i = 0; i < students.length; i++) {
    if (students[i].email === email) {
      students.splice(i, 1);
      break;
    }
  }
  saveStudents(students);
  showRegistry();
}

function makeRow(student) {
  const row = document.createElement("tr");
  const values = [student.name, student.email, student.course, student.gender, student.comments];

  for (var i = 0; i < values.length; i++) {
    const cell = document.createElement("td");
    cell.textContent = values[i];
    row.appendChild(cell);
  }

  const actionCell = document.createElement("td");
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function () {
    deleteStudent(student.email);
  });
  actionCell.appendChild(deleteButton);
  row.appendChild(actionCell);

  return row;
}

function showRegistry() {
  const students = getStudents();
  const message = document.getElementById("registryMessage");

  document.getElementById("studentCount").textContent = "Total students: " + students.length;
  registryBody.textContent = "";

  if (students.length === 0) {
    showMessage("registryMessage", "No students registered yet.", "ok");
    return;
  }

  message.textContent = "";
  message.className = "";

  // sorting only changes this list, not what is saved
  if (sortSelect.value === "az") {
    students.sort(function (a, b) {
      return a.course.localeCompare(b.course);
    });
  } else if (sortSelect.value === "za") {
    students.sort(function (a, b) {
      return b.course.localeCompare(a.course);
    });
  }

  for (let i = 0; i < students.length; i++) {
    registryBody.appendChild(makeRow(students[i]));
  }
}

if (registryBody) {
  sortSelect.addEventListener("change", showRegistry);
  showRegistry();
}

// 3. Login page
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const students = getStudents();
    let found = null;

    // look for the email in the registered students
    for (let i = 0; i < students.length; i++) {
      if (students[i].email === email) {
        found = students[i];
      }
    }

    if (found === null) {
      showMessage("loginMessage", "No account with this email", "error");
    } else if (found.password !== password) {
      showMessage("loginMessage", "Wrong password", "error");
    } else {
      showMessage("loginMessage", "Welcome back, " + found.name + " — your course is " + found.course, "ok");
    }
  });
}

// 4. Contact page
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const text = document.getElementById("contactText").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      showMessage("contactMessage", "Please enter your name", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showMessage("contactMessage", "Please enter a valid email", "error");
      return;
    }
    if (text === "") {
      showMessage("contactMessage", "Please write your message", "error");
      return;
    }

    contactForm.reset();
    showMessage("contactMessage", "Thanks, we will get back to you soon", "ok");
  });
}