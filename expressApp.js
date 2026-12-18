import express from "express";

const app = express();
const PORT = 5000;

const COMPANY_INFO = {
  name: "Vertex Tech Solutions Pvt. Ltd.",
  address: "42 Innovation Park, Sector 62, Noida, UP 201309",
  workingHours: "Monday to Friday, 9:30 AM - 6:30 PM IST",
};

const employees = [
  {
    id: 1,
    name: "Anil Kumar",
    department: "HR",
    designation: "Manager",
    salary: 55000,
    leavesLeft: 12,
  },
  {
    id: 2,
    name: "Pooja Sharma",
    department: "IT",
    designation: "Developer",
    salary: 60000,
    leavesLeft: 8,
  },
  {
    id: 3,
    name: "Rahul Verma",
    department: "IT",
    designation: "Tester",
    salary: 45000,
    leavesLeft: 0,
  },
];

// Logging middleware: print HTTP method and URL for every incoming request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());

const isPlainObject = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

const isPositiveNumber = (value) =>
  typeof value === "number" && Number.isFinite(value) && value > 0;

const isNonNegativeNumber = (value) =>
  typeof value === "number" && Number.isFinite(value) && value >= 0;

const findEmployeeIndexById = (idParam) => {
  const parsedId = Number(idParam);
  if (!Number.isInteger(parsedId)) {
    return -1;
  }
  return employees.findIndex((employee) => employee.id === parsedId);
};

const validateNewEmployee = (body) => {
  if (!isPlainObject(body)) {
    return "Request body must be a JSON object";
  }

  const { id, name, department, designation, salary, leavesLeft } = body;

  if (
    id === undefined ||
    id === null ||
    !isNonEmptyString(name) ||
    !isNonEmptyString(department) ||
    !isNonEmptyString(designation) ||
    salary === undefined ||
    salary === null ||
    leavesLeft === undefined ||
    leavesLeft === null
  ) {
    return "All fields (id, name, department, designation, salary, leavesLeft) are required";
  }

  if (typeof id !== "number" || !Number.isInteger(id)) {
    return "Employee id must be an integer";
  }

  if (!isPositiveNumber(salary)) {
    return "Salary must be a positive number";
  }

  if (!isNonNegativeNumber(leavesLeft)) {
    return "leavesLeft must be a non-negative number";
  }

  return null;
};

const validateEmployeeUpdate = (body) => {
  if (!isPlainObject(body)) {
    return "Request body must be a JSON object";
  }

  const { name, department, designation, salary, leavesLeft } = body;

  if (name !== undefined && !isNonEmptyString(name)) {
    return "Name must be a non-empty string";
  }
  if (department !== undefined && !isNonEmptyString(department)) {
    return "Department must be a non-empty string";
  }
  if (designation !== undefined && !isNonEmptyString(designation)) {
    return "Designation must be a non-empty string";
  }
  if (salary !== undefined && !isPositiveNumber(salary)) {
    return "Salary must be a positive number";
  }
  if (leavesLeft !== undefined && !isNonNegativeNumber(leavesLeft)) {
    return "leavesLeft must be a non-negative number";
  }

  return null;
};

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Employee Directory - Welcome</title>
      </head>
      <body>
        <h1>Welcome to ${COMPANY_INFO.name}</h1>
        <p>Manage and explore our Company Employee Directory through our HR portal and REST API.</p>
        <p><a href="/contact">Contact Us</a> | <a href="/employees">View Employees (JSON)</a></p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Contact - ${COMPANY_INFO.name}</title>
      </head>
      <body>
        <h1>Contact Information</h1>
        <p><strong>Company Name:</strong> ${COMPANY_INFO.name}</p>
        <p><strong>Office Address:</strong> ${COMPANY_INFO.address}</p>
        <p><strong>Working Hours:</strong> ${COMPANY_INFO.workingHours}</p>
        <p><a href="/">Back to Home</a></p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/employees", (req, res) => {
  const { department } = req.query;

  if (department !== undefined) {
    const targetDepartment = String(department).trim().toLowerCase();
    const filteredEmployees = employees.filter(
      (employee) => employee.department.toLowerCase() === targetDepartment
    );
    return res.status(200).json(filteredEmployees);
  }

  return res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const index = findEmployeeIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  return res.status(200).json(employees[index]);
});

// Q3. Add, update and delete employees
app.post("/employees", (req, res) => {
  const validationError = validateNewEmployee(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { id, name, department, designation, salary, leavesLeft } = req.body;

  const duplicateExists = employees.some((employee) => employee.id === id);
  if (duplicateExists) {
    return res.status(409).json({ message: "Employee with this id already exists" });
  }

  const newEmployee = {
    id,
    name: name.trim(),
    department: department.trim(),
    designation: designation.trim(),
    salary,
    leavesLeft,
  };

  employees.push(newEmployee);

  return res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee,
  });
});

app.put("/employees/:id", (req, res) => {
  const index = findEmployeeIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const validationError = validateEmployeeUpdate(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const existingEmployee = employees[index];
  const { name, department, designation, salary, leavesLeft } = req.body;

  // Preserve the original id even if an id is included in the request body
  const updatedEmployee = {
    ...existingEmployee,
    ...(name !== undefined && { name: name.trim() }),
    ...(department !== undefined && { department: department.trim() }),
    ...(designation !== undefined && { designation: designation.trim() }),
    ...(salary !== undefined && { salary }),
    ...(leavesLeft !== undefined && { leavesLeft }),
    id: existingEmployee.id,
  };

  employees[index] = updatedEmployee;

  return res.status(200).json({
    message: "Employee updated successfully",
    employee: updatedEmployee,
  });
});

app.delete("/employees/:id", (req, res) => {
  const index = findEmployeeIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const [deletedEmployee] = employees.splice(index, 1);

  return res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee,
  });
});

// Q4. Unknown route handler (404 JSON)
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Q4. Error-handling middleware (400 for invalid JSON, 500 for other server errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
