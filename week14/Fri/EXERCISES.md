# Week 14 Friday — Practice Exercises 1~4

## Exercise 1
- `readFileSync`: synchronous and blocks the entire Node.js process until finished.
- `readFile` (or `fs/promises` `readFile`): asynchronous and non-blocking; returns control to the event loop immediately.

## Exercise 2
`exports` is a reference to `module.exports`. Adding properties (`exports.add = ...`) works, but reassigning `exports = ...` breaks the reference. Use `module.exports = ...` when exporting a single value.

## Exercise 3
Implemented in `exercises/ex3_list_files.js`. Run with `node exercises/ex3_list_files.js`.

## Exercise 4
`node_modules` contains thousands of files reproducible by running `npm install` from `package.json`, so committing it bloats the repo and causes OS binary conflicts.