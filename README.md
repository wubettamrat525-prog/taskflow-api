
# TaskFlow API

A simple backend API built with native Node.js HTTP.
This project is part of Week 01 backend development practice.

## Project Description

TaskFlow API is a beginner-friendly project that demonstrates
how to create an HTTP server using Node.js without Express.

## Technologies Used

- Node.js
- JavaScript ES Modules
- Native HTTP module
- npm
- Git and GitHub
- Postman

## Environment Requirements

- Node.js: v26.15.1
- npm: v11.21.3
- Operating System: Windows 10/11

## Installation

Clone the repository:

```bash
git clone https://github.com/wubettamrat525-prog/taskflow-api.git
```

Navigate into the project:

```bash
cd taskflow-api
```

Install dependencies:

```bash
npm install
```

## Available Scripts

Start the server:

```bash
npm start
```

Start development mode with automatic restart:

```bash
npm run dev
```

## Server Address

http://localhost:3000

## API Routes

| Method | Endpoint | Description | Status |
|---|---|---|---|
| GET | / | Welcome message | 200 |
| GET | /health | Health check | 200 |
| GET | Any unknown path | Not found | 404 |

## External API Fetch Lab

This project includes a script that fetches todo data
from JSONPlaceholder.

Run:

```bash
node week1/labs/fetch-todos.js
```

Public API:

https://jsonplaceholder.typicode.com/todos

## Network Investigation

Network concepts and findings are documented in:

`week1/labs/week1-network.md`

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── package.json
└── README.md
```

## Scope

This project intentionally uses the native Node.js HTTP module.

Express, MongoDB, authentication and CRUD operations
are not included in Week 01.

## Author

Wubet Tamrat

## API Endpoints

The TaskFlow API currently provides the following endpoints:

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/` | Returns a welcome message and server status | 200 |
| GET | `/health` | Checks whether the server is running | 200 |
| GET | Any other path | Returns a route-not-found message | 404 |

### Example Responses

**GET /**

```json
{
  "message": "Welcome to TaskFlow API",
  "status": "running"
}
```

**GET /health**

```json
{
  "status": "ok"
}
```

**GET /unknown**

```json
{
  "message": "Route not found",
  "status": 404
}
```