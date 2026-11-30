// Promise is used for Asynchronous JS, mostly for API calls
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => response.json())
  .then(data => console.log(data))

  // Async Await is a cleaner way of writing a promise
  async function getData() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/2');
    const data = await response.json();
    console.log(data);
  }
  getData();

  // Async Await in Arrow function
  const fetchData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/3');
    const data = await response.json();
    console.log(data);
  }
  fetchData()