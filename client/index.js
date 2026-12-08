const API_URL = "http://localhost:3000/students";

const table = document.getElementById("students-table");
const form = document.getElementById("student-form");
const message = document.getElementById("message");

// Отримати всіх студентів
async function getStudents() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Не вдалося отримати список студентів");
    }

    const students = await response.json();
    renderStudents(students);
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

// Показати студентів у таблиці
function renderStudents(students) {
  table.innerHTML = "";

  students.forEach(function (student) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td>${student.skills.join(", ")}</td>
      <td>${student.email}</td>
      <td>${student.isEnrolled ? "Так" : "Ні"}</td>
      <td>
        <button onclick="updateStudent(${student.id})">Оновити</button>
        <button onclick="deleteStudent(${student.id})">Видалити</button>
      </td>
    `;
    table.appendChild(row);
  });
}

// Додати студента
async function addStudent(student) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Не вдалося додати студента");
    }

    message.textContent = "Студента додано";
    form.reset();
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const student = {
    id: Number(document.getElementById("id").value),
    name: document.getElementById("name").value,
    age: Number(document.getElementById("age").value),
    course: document.getElementById("course").value,
    skills: document.getElementById("skills").value
      .split(",")
      .map(function (skill) { return skill.trim(); }),
    email: document.getElementById("email").value,
    isEnrolled: document.getElementById("isEnrolled").checked
  };

  addStudent(student);
});

// Оновити студента
async function updateStudent(id) {
  const name = prompt("Введіть нове ім'я:");
  if (name === null || name.trim() === "") return;

  const age = prompt("Введіть новий вік:");
  if (age === null || age.trim() === "") return;

  const course = prompt("Введіть новий курс:");
  if (course === null || course.trim() === "") return;

  const skills = prompt("Введіть навички через кому:");
  if (skills === null || skills.trim() === "") return;

  const email = prompt("Введіть новий email:");
  if (email === null || email.trim() === "") return;

  const isEnrolled = confirm("Студент зарахований?");

  const student = {
    id: Number(id),
    name: name,
    age: Number(age),
    course: course,
    skills: skills.split(",").map(function (skill) { return skill.trim(); }),
    email: email,
    isEnrolled: isEnrolled
  };

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Не вдалося оновити студента");
    }

    message.textContent = "Дані студента оновлено";
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

// Видалити студента
async function deleteStudent(id) {
  if (!confirm("Видалити цього студента?")) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!response.ok) {
      throw new Error("Не вдалося видалити студента");
    }

    message.textContent = "Студента видалено";
    getStudents();
  } catch (error) {
    message.textContent = "Помилка: " + error.message;
  }
}

getStudents();
