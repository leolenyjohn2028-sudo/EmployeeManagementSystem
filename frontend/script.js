function loadEmployees() {
  fetch("../backend/get_employees.php")
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("employeeTable");
      table.innerHTML = "";
      data.forEach((emp, i) => {
        table.innerHTML += `
          <tr class="text-center border">
            <td class="p-2">${i + 1}</td>
            <td class="p-2">${emp.name}</td>
            <td class="p-2">${emp.department}</td>
            <td class="p-2 flex gap-2 justify-center">
              <button onclick="openModal(${emp.id}, '${emp.name}', '${emp.department}')" class="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
              <button onclick="deleteEmp(${emp.id})" class="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
            </td>
          </tr>
        `;
      });
    });
}

document.getElementById("employeeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", document.getElementById("name").value);
  formData.append("department", document.getElementById("department").value);

  fetch("../backend/add_employee.php", {
    method: "POST",
    body: formData
  }).then(() => {
    loadEmployees();
    document.getElementById("employeeForm").reset();
  });
});

function deleteEmp(id) {
  fetch("../backend/delete_employee.php?id=" + id)
    .then(() => loadEmployees());
}

// Modal functions
function openModal(id, name, dept) {
  document.getElementById("editModal").classList.remove("hidden");
  document.getElementById("editModal").classList.add("flex");

  document.getElementById("editId").value = id;
  document.getElementById("editName").value = name;
  document.getElementById("editDept").value = dept;
}

function closeModal() {
  document.getElementById("editModal").classList.add("hidden");
  document.getElementById("editModal").classList.remove("flex");
}

function updateEmp() {
  const id = document.getElementById("editId").value;
  const formData = new FormData();
  formData.append("id", id);
  formData.append("name", document.getElementById("editName").value);
  formData.append("department", document.getElementById("editDept").value);

  fetch("../backend/update_employee.php", {
    method: "POST",
    body: formData
  }).then(() => {
    closeModal();
    loadEmployees();
  });
}

loadEmployees();
