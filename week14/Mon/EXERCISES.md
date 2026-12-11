# Week 14 Monday — Practice Exercises 1~4

## Exercise 1
An `async` function implicitly returns a Promise. React expects the `useEffect` callback to return either `undefined` or a cleanup function. Define an inner `async` function inside `useEffect` and call it immediately.

## Exercise 2
Implemented in `src/exercises/Ex2_PostDetail.jsx` (fetches `[https://jsonplaceholder.typicode.com/posts/1](https://jsonplaceholder.typicode.com/posts/1)` on mount with `AbortController`, loading, and error states).

## Exercise 3
- `response.json()`: Fetch API method that reads the response stream and parses JSON asynchronously (returns a Promise).
- `JSON.parse(text)`: Synchronous method that parses a JSON string already in memory.

## Exercise 4
```js
const res = await fetch('/api/data');
console.log(res.status);
console.log(res.headers.get('content-type'));
if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
const data = await res.json();
```