const API = "https://jsonplaceholder.typicode.com/users";

let employees = [];
let editId = null;

// ✅ LOAD EMPLOYEES (GET)
async function getEmployees() {
  try {
    const res = await fetch(API);
    employees = await res.json();
    displayEmployees();
  } catch (error) {
    showMessage("Error loading employees", "error");
  }
}

// ✅ DISPLAY TABLE (map)
function displayEmployees() {
  const table = document.getElementById("employeeTable");

  table.innerHTML = employees.map(emp => `
    <tr>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.company?.name || "N/A"}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editEmployee(${emp.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${emp.id})">Delete</button>
      </td>
    </tr>
  `).join("");
}

// ✅ SHOW MESSAGE ABOVE FORM
function showMessage(text, type) {
  const msg = document.getElementById("msg");

  msg.innerText = text;
  msg.style.display = "block";

  if (type === "success") {
    msg.style.color = "green";
  } else {
    msg.style.color = "red";
  }

  setTimeout(() => {
    msg.innerText = "";
  }, 3000);
}

// ✅ ADD / UPDATE
document.getElementById("employeeForm").onsubmit = async function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  try {
    if (editId) {
      // 🔹 UPDATE (PUT)
      await fetch(`${API}/${editId}`, {
        method: "PUT"
      });

      employees = employees.map(emp =>
        emp.id === editId ? { ...emp, name, email } : emp
      );

      showMessage("Employee Updated Successfully!", "success");

      editId = null;
      document.getElementById("formTitle").innerText = "Add Employee";

    } else {
      // 🔹 ADD (POST)
      await fetch(API, {
        method: "POST"
      });

      employees.push({
        id: Date.now(),
        name,
        email,
        company: { name: "New Company" }
      });

      showMessage("Employee Added Successfully!", "success");
    }

    displayEmployees();
    e.target.reset();

  } catch (error) {
    showMessage("Error saving data", "error");
  }
};

// ✅ EDIT FUNCTION
function editEmployee(id) {
  const emp = employees.find(e => e.id === id);

  document.getElementById("name").value = emp.name;
  document.getElementById("email").value = emp.email;

  editId = id;
  document.getElementById("formTitle").innerText = "Update Employee";
}

// ✅ DELETE FUNCTION
async function deleteEmployee(id) {
  if (!confirm("Are you sure you want to delete?")) return;

  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    employees = employees.filter(emp => emp.id !== id);

    displayEmployees();
    showMessage("Employee Deleted Successfully!", "success");

  } catch (error) {
    showMessage("Error deleting employee", "error");
  }
}

// 🚀 INITIAL LOAD
getEmployees();