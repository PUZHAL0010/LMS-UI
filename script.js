// ---------- UTIL ----------
const showAlert = (msg) => {
  const alert = document.createElement("div");
  alert.className = "alert";
  alert.textContent = msg;
  document.getElementById("alertBox").appendChild(alert);
  setTimeout(() => alert.remove(), 3000);
};

// ---------- LOGIN ----------
document.getElementById("loginBtn").onclick = () => {
  const user = username.value.trim();
  const pass = password.value.trim();

  userErr.textContent = "";
  passErr.textContent = "";

  if (!user) return userErr.textContent = "Username required";
  if (!pass) return passErr.textContent = "Password required";

  loginPage.classList.add("hidden");
  dashboardPage.classList.remove("hidden");
  showAlert("Login Successful");
};

// ---------- SIDEBAR ----------
menuBtn.onclick = () => sidebar.classList.toggle("show");

// ---------- NAVIGATION ----------
document.querySelectorAll("#sidebar a").forEach(link => {
  link.onclick = () => {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    document.querySelectorAll("#sidebar a").forEach(a => a.classList.remove("active"));

    document.getElementById(link.dataset.page).classList.remove("hidden");
    link.classList.add("active");
  };
});

// ---------- DASHBOARD CARDS ----------
const stats = [
  { label: "Courses", value: 5 },
  { label: "Assignments", value: 2 },
  { label: "Attendance", value: "90%" },
  { label: "GPA", value: 8.5 }
];

stats.forEach(s => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `<h3>${s.value}</h3><p>${s.label}</p>`;
  cards.appendChild(div);
});

// ---------- COURSES ----------
const courses = [
  { name: "JavaScript", status: "Active" },
  { name: "Python", status: "Completed" }
];

courses.forEach(c => {
  const div = document.createElement("div");
  div.className = "course-card";
  div.innerHTML = `<h4>${c.name}</h4><span class="${c.status.toLowerCase()}">${c.status}</span>`;
  courseList.appendChild(div);
});

// ---------- ASSIGNMENTS ----------
const assignments = [
  { title: "JS Project", due: "2026-02-15", status: "Pending" }
];

assignments.forEach((a, i) => {
  const today = new Date();
  if (today > new Date(a.due)) a.status = "Late";

  const div = document.createElement("div");
  div.className = "assignment-card";
  div.innerHTML = `
    <h4>${a.title}</h4>
    <p class="${a.status.toLowerCase()}">${a.status}</p>
    <button ${a.status !== "Pending" ? "disabled" : ""}>Submit</button>
  `;

  div.querySelector("button").onclick = () => {
    a.status = "Submitted";
    showAlert("Assignment Submitted");
    location.reload();
  };

  assignmentList.appendChild(div);
});

// ---------- PROFILE ----------
editProfileBtn.onclick = () => {
  if (profileName.disabled) {
    profileName.disabled = false;
    editProfileBtn.textContent = "Save";
  } else {
    profileName.disabled = true;
    editProfileBtn.textContent = "Edit Profile";
    showAlert("Profile Updated");
  }
};

// ---------- THEME ----------
const savedTheme = localStorage.getItem("theme");
if (savedTheme) document.body.classList.add(savedTheme);

themeBtn.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "");
};