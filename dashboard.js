let employees = [
  { id: "E001", name: "S.Arikah", email: "syedaarikahtarique@gmail.com", phone: "03001234567", department: "IT", position: "Developer", salary: 80000, joiningDate: "2026-02-10", status: "Active" },
  { id: "E002", name: "Areeba", email: "areebaehtasham12@gmail.com", phone: "03011234567", department: "IT", position: "Developer", salary: 80000, joiningDate: "2026-03-05", status: "Active" },
  { id: "E003", name: "Bilal ", email: "bilal@company.com", phone: "03021234567", department: "Finance", position: "Accountant", salary: 65000, joiningDate: "2026-01-20", status: "Inactive" },
  { id: "E004", name: "Ayesha ", email: "ayesha@company.com", phone: "03031234567", department: "IT", position: "UI/UX Designer", salary: 70000, joiningDate: "2026-02-28", status: "Active" },
  { id: "E005", name: "Usman ", email: "usman@company.com", phone: "03041234567", department: "Sales", position: "Sales Executive", salary: 55000, joiningDate: "2026-04-12", status: "Active" },
  { id: "E006", name: "Hina ", email: "hina@company.com", phone: "03051234567", department: "HR", position: "Recruiter", salary: 58000, joiningDate: "2026-03-22", status: "Inactive" },
  { id: "E007", name: "Fahad ", email: "fahad@company.com", phone: "03061234567", department: "Finance", position: "Finance Manager", salary: 95000, joiningDate: "2026-01-08", status: "Active" },
  { id: "E008", name: "Zara ", email: "zara@company.com", phone: "03071234567", department: "Sales", position: "Sales Manager", salary: 88000, joiningDate: "2026-05-15", status: "Active" }
];

let attendance = {};
employees.forEach(function (e) { attendance[e.id] = "Present"; });

let editingId = null;
let deleteTargetId = null;

document.querySelectorAll(".menu a[data-target]").forEach(function (link) {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    goToPage(link.dataset.target);
  });
});

document.getElementById("goToAddBtn").addEventListener("click", function () {
  resetForm();
  goToPage("addEmployeePage");
});

function goToPage(targetId) {
  document.querySelectorAll(".menu a[data-target]").forEach(function (l) { l.classList.remove("active"); });
  const navLink = document.querySelector('.menu a[data-target="' + targetId + '"]');
  if (navLink) navLink.classList.add("active");
  else {
    const empLink = document.querySelector('.menu a[data-target="employeesPage"]');
    if (targetId === "addEmployeePage" && empLink) empLink.classList.add("active");
  }

  document.querySelectorAll(".page").forEach(function (p) { p.classList.remove("active"); });
  document.getElementById(targetId).classList.add("active");
}

document.getElementById("themeBtn").addEventListener("click", function () {
  const span = this.querySelector("span");
  const icon = this.querySelector("i");
  if (span.textContent === "Light Mode") {
    span.textContent = "Dark Mode";
    icon.className = "fa-solid fa-moon";
  } else {
    span.textContent = "Light Mode";
    icon.className = "fa-solid fa-sun";
  }
});

function renderTable(list) {
  const data = list || employees;
  const tbody = document.getElementById("employeeTableBody");
  tbody.innerHTML = "";

  data.forEach(function (emp) {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + emp.id + "</td>" +
      "<td>" + emp.name + "</td>" +
      "<td>" + emp.email + "</td>" +
      "<td>" + emp.department + "</td>" +
      "<td>" + emp.position + "</td>" +
      "<td>" + emp.salary + "</td>" +
      "<td><span class='status-pill " + emp.status + "'>" + emp.status + "</span></td>" +
      "<td>" +
      "<button class='action-btn view-btn' data-id='" + emp.id + "'>View</button>" +
      "<button class='action-btn edit-btn' data-id='" + emp.id + "'>Edit</button>" +
      "<button class='action-btn delete-btn' data-id='" + emp.id + "'>Delete</button>" +
      "</td>";
    tbody.appendChild(row);
  });

  tbody.querySelectorAll(".view-btn").forEach(function (b) { b.addEventListener("click", function () { openView(b.dataset.id); }); });
  tbody.querySelectorAll(".edit-btn").forEach(function (b) { b.addEventListener("click", function () { openEdit(b.dataset.id); }); });
  tbody.querySelectorAll(".delete-btn").forEach(function (b) { b.addEventListener("click", function () { openDeleteConfirm(b.dataset.id); }); });
}

document.getElementById("searchInput").addEventListener("input", function () {
  const term = this.value.toLowerCase();
  const filtered = employees.filter(function (e) {
    return e.name.toLowerCase().includes(term) ||
      e.id.toLowerCase().includes(term) ||
      e.department.toLowerCase().includes(term);
  });
  renderTable(filtered);
});

function openView(id) {
  const emp = employees.find(function (e) { return e.id === id; });
  if (!emp) return;
  document.getElementById("viewModalContent").innerHTML =
    "<h2 style='margin-bottom:12px;color:#fff;'>Employee Details</h2>" +
    "<p class='row'><b>ID:</b> " + emp.id + "</p>" +
    "<p class='row'><b>Name:</b> " + emp.name + "</p>" +
    "<p class='row'><b>Email:</b> " + emp.email + "</p>" +
    "<p class='row'><b>Phone:</b> " + emp.phone + "</p>" +
    "<p class='row'><b>Department:</b> " + emp.department + "</p>" +
    "<p class='row'><b>Position:</b> " + emp.position + "</p>" +
    "<p class='row'><b>Salary:</b> " + emp.salary + "</p>" +
    "<p class='row'><b>Joining Date:</b> " + emp.joiningDate + "</p>" +
    "<p class='row'><b>Status:</b> " + emp.status + "</p>" +
    "<button class='btn-primary' id='closeViewBtn'>Close</button>";
  document.getElementById("viewModal").classList.add("show");
  document.getElementById("closeViewBtn").addEventListener("click", function () {
    document.getElementById("viewModal").classList.remove("show");
  });
}

function openDeleteConfirm(id) {
  deleteTargetId = id;
  document.getElementById("deleteModal").classList.add("show");
}
document.getElementById("cancelDeleteBtn").addEventListener("click", function () {
  deleteTargetId = null;
  document.getElementById("deleteModal").classList.remove("show");
});
document.getElementById("confirmDeleteBtn").addEventListener("click", function () {
  employees = employees.filter(function (e) { return e.id !== deleteTargetId; });
  delete attendance[deleteTargetId];
  deleteTargetId = null;
  document.getElementById("deleteModal").classList.remove("show");
  renderAll();
});

function resetForm() {
  editingId = null;
  document.getElementById("formTitle").textContent = "Add Employee";
  document.getElementById("submitBtn").textContent = "Save Employee";
  document.getElementById("employeeForm").reset();
  document.getElementById("empId").disabled = false;
  ["empId", "empName", "empEmail", "empPhone", "empDept", "empPosition", "empSalary", "empJoinDate"].forEach(function (f) {
    document.getElementById("err_" + f).textContent = "";
  });
}

function openEdit(id) {
  const emp = employees.find(function (e) { return e.id === id; });
  if (!emp) return;
  editingId = id;
  document.getElementById("formTitle").textContent = "Edit Employee";
  document.getElementById("submitBtn").textContent = "Update Employee";

  document.getElementById("empId").value = emp.id;
  document.getElementById("empId").disabled = true;
  document.getElementById("empName").value = emp.name;
  document.getElementById("empEmail").value = emp.email;
  document.getElementById("empPhone").value = emp.phone;
  document.getElementById("empDept").value = emp.department;
  document.getElementById("empPosition").value = emp.position;
  document.getElementById("empSalary").value = emp.salary;
  document.getElementById("empJoinDate").value = emp.joiningDate;
  document.getElementById("empStatus").value = emp.status;

  goToPage("addEmployeePage");
}

document.getElementById("employeeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const id = document.getElementById("empId").value.trim();
  const name = document.getElementById("empName").value.trim();
  const email = document.getElementById("empEmail").value.trim();
  const phone = document.getElementById("empPhone").value.trim();
  const dept = document.getElementById("empDept").value.trim();
  const position = document.getElementById("empPosition").value.trim();
  const salary = document.getElementById("empSalary").value.trim();
  const joinDate = document.getElementById("empJoinDate").value;
  const status = document.getElementById("empStatus").value;

  let valid = true;
  function setErr(field, msg) {
    document.getElementById("err_" + field).textContent = msg;
    if (msg) valid = false;
  }

  setErr("empId", id ? "" : "Employee ID is required.");
  setErr("empName", name ? "" : "Full name is required.");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  setErr("empEmail", !email ? "Email is required." : (!emailRegex.test(email) ? "Enter a valid email address." : ""));

  setErr("empPhone", phone ? "" : "Phone is required.");
  setErr("empDept", dept ? "" : "Department is required.");
  setErr("empPosition", position ? "" : "Position is required.");
  setErr("empSalary", !salary ? "Salary is required." : (isNaN(Number(salary)) ? "Salary must be a number." : ""));
  setErr("empJoinDate", joinDate ? "" : "Joining date is required.");

  if (id && !editingId) {
    const exists = employees.some(function (emp) { return emp.id === id; });
    if (exists) setErr("empId", "This Employee ID already exists.");
  }

  if (!valid) return;

  if (editingId) {
    const emp = employees.find(function (e) { return e.id === editingId; });
    emp.name = name; emp.email = email; emp.phone = phone; emp.department = dept;
    emp.position = position; emp.salary = Number(salary); emp.joiningDate = joinDate; emp.status = status;
  } else {
    employees.push({ id, name, email, phone, department: dept, position, salary: Number(salary), joiningDate: joinDate, status });
    attendance[id] = "Present";
  }

  resetForm();
  renderAll();
  goToPage("employeesPage");
});

function updateDashboard() {
  const total = employees.length;
  const active = employees.filter(function (e) { return e.status === "Active"; }).length;
  const inactive = employees.filter(function (e) { return e.status === "Inactive"; }).length;
  const deptCount = new Set(employees.map(function (e) { return e.department; })).size;

  document.getElementById("totalEmployees").textContent = total;
  document.getElementById("activeEmployees").textContent = active;
  document.getElementById("inactiveEmployees").textContent = inactive;
  document.getElementById("totalDepartments").textContent = deptCount;
}

function renderAttendance() {
  const tbody = document.getElementById("attendanceTableBody");
  tbody.innerHTML = "";
  employees.forEach(function (emp) {
    const status = attendance[emp.id] || "Present";
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + emp.id + "</td><td>" + emp.name + "</td><td>" + emp.department + "</td>" +
      "<td><span class='status-pill " + status + "'>" + status + "</span></td>" +
      "<td><button class='action-btn " + (status === "Present" ? "delete-btn" : "view-btn") + "' data-id='" + emp.id + "'>" +
      (status === "Present" ? "Mark Absent" : "Mark Present") + "</button></td>";
    tbody.appendChild(row);
  });
  tbody.querySelectorAll("button[data-id]").forEach(function (b) {
    b.addEventListener("click", function () {
      const id = b.dataset.id;
      attendance[id] = attendance[id] === "Present" ? "Absent" : "Present";
      renderAttendance();
    });
  });
}

function renderSalary() {
  const tbody = document.getElementById("salaryTableBody");
  tbody.innerHTML = "";
  let total = 0;
  employees.forEach(function (emp) {
    total += Number(emp.salary) || 0;
    const row = document.createElement("tr");
    row.innerHTML = "<td>" + emp.id + "</td><td>" + emp.name + "</td><td>" + emp.department + "</td><td>" + emp.salary + "</td>";
    tbody.appendChild(row);
  });
  document.getElementById("totalPayroll").textContent = total;
  document.getElementById("avgSalary").textContent = employees.length ? Math.round(total / employees.length) : 0;
}

function renderReports() {
  const box = document.getElementById("reportsCards");
  box.innerHTML = "";
  const deptSet = new Set(employees.map(function (e) { return e.department; }));
  deptSet.forEach(function (d) {
    const count = employees.filter(function (e) { return e.department === d; }).length;
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = "<span class='stat-value'>" + count + "</span><span class='stat-label'>" + d + "</span>";
    box.appendChild(card);
  });
}
function renderAll() {
  renderTable();
  updateDashboard();
  renderAttendance();
  renderSalary();
  renderReports();
}

renderAll();
var ctx = document.getElementById("attendanceChart");

new Chart(ctx, {
  type: "line",

  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],

    datasets: [
      {
        label: "Attendance",
        data: [96, 98, 94, 97, 92],
        borderWidth: 2,
        tension: 0.4
      }
    ]
  },

  options: {
    responsive: true
  }
});
var departmentCtx = document.getElementById("departmentChart");

new Chart(departmentCtx, {
  type: "doughnut",

  data: {
    labels: [
      "IT",
      "HR",
      "Finance",
      "Marketing",
      "Sales"
    ],

    datasets: [
      {
        data: [30, 20, 15, 20, 15],
        borderWidth: 0
      }
    ]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom"
      }
    }
  }
});
var payrollCtx = document.getElementById("payrollChart");

new Chart(payrollCtx, {
  type: "bar",

  data: {
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul"],

    datasets: [
      {
        label: "Base Salary",
        data: [420000, 435000, 440000, 460000, 475000, 490000],
        borderWidth: 0
      },
      {
        label: "Performance Bonus",
        data: [35000, 40000, 30000, 50000, 38000, 42000],
        borderWidth: 0
      }
    ]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: true
      }
    },

    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
var performanceCtx = document.getElementById("performanceChart");

new Chart(performanceCtx, {
  type: "bar",

  data: {
    labels: [
      "4.5 - 5.0",
      "4.0 - 4.4",
      "3.5 - 3.9",
      "3.0 - 3.4",
      "< 3.0"
    ],

    datasets: [
      {
        label: "Employees",
        data: [28, 42, 21, 6, 2],
        borderWidth: 0
      }
    ]
  },

  options: {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false
      }
    },

    scales: {
      x: {
        beginAtZero: true,
        max: 60
      }
    }
  }
});

var themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i><span>Dark Mode</span>';
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i><span>Light Mode</span>';
    }
});
var exportButton = document.querySelector(".report-header button");

exportButton.onclick = function () {
    var report = "Employee Efficiency Report\n\n";

    report += "S.Arikah  - 96%\n";
     report += " Areeba Ehthsham- 95%\n";
    report += "Ali Khan - 94%\n";
    report += "Sara Malik - 91%\n";
    report += "Hassan Ahmed - 81%\n";

    var file = new Blob([report], {
        type: "text/plain"
    });

    var link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "employee-efficiency-report.txt";

    link.click();

    URL.revokeObjectURL(link.href);
};

// Add Employee 
function resetForm() {
  editingId = null;
  document.getElementById("formTitle").textContent = "Add Employee";
  document.getElementById("submitBtn").textContent = "Save Employee";
  document.getElementById("employeeForm").reset();
  document.getElementById("empId").disabled = false;
  ["empId","empName","empEmail","empPhone","empDept","empPosition","empSalary","empJoinDate"].forEach(function (f) {
    document.getElementById("err_" + f).textContent = "";
  });
}
 
document.getElementById("cancelFormBtn").addEventListener("click", function () {
  resetForm();
  goToPage("employeesPage");
});
 
function openEdit(id) {
  const emp = employees.find(function (e) { return e.id === id; });
  if (!emp) return;
  editingId = id;
  document.getElementById("formTitle").textContent = "Edit Employee";
  document.getElementById("submitBtn").textContent = "Update Employee";
 
  document.getElementById("empId").value = emp.id;
  document.getElementById("empId").disabled = true;
  document.getElementById("empName").value = emp.name;
  document.getElementById("empEmail").value = emp.email;
  document.getElementById("empPhone").value = emp.phone;
  document.getElementById("empDept").value = emp.department;
  document.getElementById("empPosition").value = emp.position;
  document.getElementById("empSalary").value = emp.salary;
  document.getElementById("empJoinDate").value = emp.joiningDate;
  document.getElementById("empStatus").value = emp.status;
 
  goToPage("addEmployeePage");
}
 
document.getElementById("employeeForm").addEventListener("submit", function (e) {
  e.preventDefault();
 
  const id = document.getElementById("empId").value.trim();
  const name = document.getElementById("empName").value.trim();
  const email = document.getElementById("empEmail").value.trim();
  const phone = document.getElementById("empPhone").value.trim();
  const dept = document.getElementById("empDept").value.trim();
  const position = document.getElementById("empPosition").value.trim();
  const salary = document.getElementById("empSalary").value.trim();
  const joinDate = document.getElementById("empJoinDate").value;
  const status = document.getElementById("empStatus").value;
 
  let valid = true;
  function setErr(field, msg) {
    document.getElementById("err_" + field).textContent = msg;
    if (msg) valid = false;
  }
 
  setErr("empId", id ? "" : "Employee ID is required.");
  setErr("empName", name ? "" : "Full name is required.");
 
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  setErr("empEmail", !email ? "Email is required." : (!emailRegex.test(email) ? "Enter a valid email address." : ""));
 
  setErr("empPhone", phone ? "" : "Phone is required.");
  setErr("empDept", dept ? "" : "Department is required.");
  setErr("empPosition", position ? "" : "Position is required.");
  setErr("empSalary", !salary ? "Salary is required." : (isNaN(Number(salary)) ? "Salary must be a number." : ""));
  setErr("empJoinDate", joinDate ? "" : "Joining date is required.");
 
  if (id && !editingId) {
    const exists = employees.some(function (emp) { return emp.id === id; });
    if (exists) setErr("empId", "This Employee ID already exists.");
  }
 
  if (!valid) return;
 
  if (editingId) {
    const emp = employees.find(function (e) { return e.id === editingId; });
    emp.name = name; emp.email = email; emp.phone = phone; emp.department = dept;
    emp.position = position; emp.salary = Number(salary); emp.joiningDate = joinDate; emp.status = status;
  } else {
    employees.push({ id, name, email, phone, department: dept, position, salary: Number(salary), joiningDate: joinDate, status });
    attendance[id] = "Present";
  }
 
  resetForm();
  renderAll();
  goToPage("employeesPage");
});