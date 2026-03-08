# Technical Test

This repository contains the solutions for the two technical exercises provided.

## Exercise 1

### Key Features:

- **Framework Agnostic:** I used native Web APIs (`fetch`) and reactive programming (`RxJS`), making it portable to any TypeScript environment.
- **Concurrency Management:** I used the `mergeMap` operator to ensure that only a specific number of requests are active at any given time, preventing system overload using the `concurrent` parameter.
- **Data Integrity:** Regardless of the order in which requests finish, the final output preserves the original sequence of the input URLs.

### How to test:

1. **Request Interception:** I would replace the global `fetch` function with a mock implementation to control network responses.
2. **Concurrency Validation:** By observing the lifecycle of the intercepted requests, I would verify that the system maintains a maximum of `N` simultaneous active calls, ensuring the concurrency limit is working correctly.
3. **Data Consistency:** I would validate that the output array preserves the exact index order of the input URLs, confirming that the solution correctly handles out-of-order responses without reordering the final result incorrectly.

## Exercise 2

### Key Features:

- **High Efficiency:** The algorithm calculates the license plate directly from the index using mathematical operations.
- **Logic:** The system organizes plates into "levels" based on the number of letters (from 0 to 6). Once the level is determined (number of numbers and letters), the numeric and alphabetic parts are calculated.
- **Performance:** This is an $O(1)$ constant time solution, meaning it performs just as fast for the first plate as it does for the very last one.
