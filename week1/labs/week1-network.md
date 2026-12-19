
# Week 01 - Network Investigation

## 1. What is HTTP?

HTTP stands for Hypertext Transfer Protocol.

It is a communication protocol that allows
clients and servers to exchange information
over a network.

## 2. What is a Client?

A client is an application or device that sends
requests to a server.

Examples:
- Google Chrome
- Postman
- Mobile applications

## 3. What is a Server?

A server is a program or computer that receives
requests from clients and sends responses.

In this project, Node.js acts as our server.

## 4. What is an HTTP Request?

An HTTP request is a message sent by a client
to request information or an action from a server.

It contains:
- HTTP method
- URL
- Headers
- Optional body

## 5. What is an HTTP Response?

An HTTP response is a message returned by a
server after receiving a request.

It contains:
- Status code
- Headers
- Response body

## 6. What is GET?

GET is an HTTP method used to retrieve data
from a server.

Our TaskFlow API uses GET for:
- /
- /health

## 7. HTTP Status Codes

200 OK:
Means the request was successful.

404 Not Found:
Means the requested route does not exist.

## 8. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight data format used to exchange
information between applications.

Example:

{
  "status": "ok"
}

## 9. How TaskFlow Handles Requests

Our TaskFlow server uses the native Node.js HTTP module.

When a request arrives:
1. The server receives the request.
2. It checks the HTTP method.
3. It checks the requested URL.
4. It sends the appropriate JSON response.
5. Unknown routes receive a 404 response.

## 10. External API Investigation

I used the JSONPlaceholder public API:

https://jsonplaceholder.typicode.com/todos

I used JavaScript fetch() to request todo data.

The response was converted into JavaScript
objects using response.json().

The returned todo information was printed
in the terminal.
## 11. Practical HTTP Request and Response Examples

### Example 1: Welcome Route

Request:

```http
GET / HTTP/1.1
Host: localhost:3000
```

Response status:

```text
200 OK
```

Response body:

```json
{
  "message": "Welcome to TaskFlow API",
  "status": "running"
}
```

### Example 2: Health Check

Request:

```http
GET /health HTTP/1.1
Host: localhost:3000
```

Response status:

```text
200 OK
```

Response body:

```json
{
  "status": "ok"
}
```

### Example 3: Unknown Route

Request:

```http
GET /unknown HTTP/1.1
Host: localhost:3000
```

Response status:

```text
404 Not Found
```

Response body:

```json
{
  "message": "Route not found",
  "status": 404
}
```

These examples demonstrate how the TaskFlow API responds to different HTTP requests.
