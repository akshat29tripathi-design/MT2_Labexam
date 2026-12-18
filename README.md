# MT2-LABEXAM — Company Employee Directory Application

Full Stack Development: Web Designing Workshop-3 (Semester 3) — MT2 Lab Examination (Set F).

This project contains:
- **Part A (`expressApp.js`)**: An Express.js REST API for managing an in-memory employee directory.
- **Part B (`employees.mongodb.js`)**: MongoDB queries (`mongosh` / MongoDB Compass) for searching and updating employee records in `companyDB`.

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- employees.mongodb.js
|-- screenshots/
```

## Setup & Installation

1. Navigate to the project folder:
   ```bash
   cd MT2-LABEXAM
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Part A: Running the Express.js REST API

Start the server:
```bash
node expressApp.js
```

Expected console output:
```text
Express Server running at http://localhost:5000
```

### API Endpoints

| Method | Endpoint | Description | Expected Status |
| --- | --- | --- | --- |
| `GET` | `/` | Company welcome page (HTML) | `200` |
| `GET` | `/contact` | Company name, office address, and working hours (HTML) | `200` |
| `GET` | `/employees` | Get all employees (JSON) | `200` |
| `GET` | `/employees?department=IT` | Filter employees by department (returns `[]` if none match) | `200` |
| `GET` | `/employees/:id` | Get a single employee by ID | `200` / `404` |
| `POST` | `/employees` | Add a new employee | `201` / `400` / `409` |
| `PUT` | `/employees/:id` | Update employee details without changing `id` | `200` / `400` / `404` |
| `DELETE` | `/employees/:id` | Delete an employee by ID | `200` / `404` |

### Sample `POST /employees` Request

```json
{
  "id": 4,
  "name": "Arjun Bose",
  "department": "IT",
  "designation": "Developer",
  "salary": 58000,
  "leavesLeft": 14
}
```

### Error & Logging Middleware
- Logs `<METHOD> <URL>` for every incoming request.
- Returns `404` JSON for unknown routes.
- Returns `400` JSON when the request body contains invalid JSON.
- Returns `500` JSON for unexpected server errors.

## Part B: Running MongoDB Queries

1. Start MongoDB (`mongod`) and open `mongosh` or MongoDB Compass / VS Code MongoDB Playground.
2. Run the setup and queries in [`employees.mongodb.js`](./employees.mongodb.js) in order (Setup, then Q5 through Q9).

## Screenshots Checklist (`screenshots/`)

Save screenshots for submission in `screenshots/`:
- Running server terminal output
- Browser views of `/` and `/contact`
- Postman `GET`, `POST`, `PUT`, and `DELETE` requests
- One error response (`400`, `404`, or `409`)
- Output of each MongoDB query (Q5–Q9)
