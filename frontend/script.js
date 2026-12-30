const API_URL = "http://localhost:3000/api/students";

const rows = document.querySelector("#student-rows");
const message = document.querySelector("#message");
const countDisplay = document.querySelector("#student-count");
const filterButtons = document.querySelectorAll(".filter-button");

function setMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function renderStudents(students) {
  rows.replaceChildren();

  if (students.length === 0) {
    const row = document.createElement("tr");
    row.className = "empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 4;
    cell.textContent = "No students in this group yet.";
    row.append(cell);
    rows.append(row);
    return;
  }

  for (const student of students) {
    const row = document.createElement("tr");
    const idCell = document.createElement("td");
    const nameCell = document.createElement("td");
    const courseCell = document.createElement("td");
    const statusCell = document.createElement("td");
    const badge = document.createElement("span");

    idCell.textContent = student.id;
    nameCell.textContent = student.name;
    nameCell.className = "student-name";
    courseCell.textContent = student.course;
    badge.className = `status-badge ${
      student.status === "Active" ? "status-active" : "status-inactive"
    }`;
    badge.textContent = student.status;
    statusCell.append(badge);
    row.append(idCell, nameCell, courseCell, statusCell);
    rows.append(row);
  }
}

async function loadStudents(endpoint) {
  filterButtons.forEach((button) => {
    button.disabled = true;
  });
  setMessage("Finding your students...");

  try {
    const response = await fetch(`${API_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const students = await response.json();
    renderStudents(students);
    setMessage(`Showing ${students.length} student${students.length === 1 ? "" : "s"}.`);
  } catch (error) {
    console.error("Could not load students:", error);
    setMessage("We couldn't reach the student list. Check that the API is running, then try again.", true);
  } finally {
    filterButtons.forEach((button) => {
      button.disabled = false;
    });
  }
}

async function loadStudentCount() {
  try {
    const response = await fetch(`${API_URL}/count`);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const result = await response.json();
    countDisplay.textContent = result.count;
  } catch (error) {
    console.error("Could not load student count:", error);
    countDisplay.textContent = "—";
    setMessage("We couldn't load the total. Check that the API is running.", true);
  }
}

document.querySelector("#load-all").addEventListener("click", () => loadStudents(""));
document.querySelector("#load-active").addEventListener("click", () => loadStudents("/active"));
document.querySelector("#load-inactive").addEventListener("click", () => loadStudents("/inactive"));

loadStudentCount();
