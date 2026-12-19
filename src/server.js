
import http from 'node:http';

const PORT = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {

  // Set response type to JSON
  res.setHeader('Content-Type', 'application/json');

  // Welcome route
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200);

    res.end(JSON.stringify({
      message: 'Welcome to TaskFlow API',
      status: 'running'
    }));
  }

  // Health route
  else if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200);

    res.end(JSON.stringify({
      status: 'ok'
    }));
  }

  // Handle unknown routes
  else {
    res.writeHead(404);

    res.end(JSON.stringify({
      message: 'Route not found',
      status: 404
    }));
  }

});

// Start the server
server.listen(PORT, () => {
  console.log(`TaskFlow API running at http://localhost:${PORT}`);
});
