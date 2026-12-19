
// Week 01 Lab: Fetch Todos from JSONPlaceholder
// This script demonstrates how to make an HTTP GET request
// using JavaScript's built-in fetch() function.

// Public API endpoint containing todo items
const API_URL = 'https://jsonplaceholder.typicode.com/todos';

async function fetchTodos() {
  try {
    console.log('Fetching todos...');

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const todos = await response.json();

    console.log('Successfully fetched todos!');
    console.log(todos);

  } catch (error) {
    console.error('Error:', error.message);
  }
}

fetchTodos();
