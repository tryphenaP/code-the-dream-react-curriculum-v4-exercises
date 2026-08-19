// TOPIC: StrictMode Effects and Cleanup
// TASK: Notice how the count increments incorrectly based on the `setInterval` logic. Fix the useEffect so that the counter increments correctly.

import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);

    // Cleanup function to clear the interval
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div>
      <h2>StrictMode Timer Bug</h2>
      <p>Count: {count}</p>
    </div>
  );
}

// Write your explanation of how StrictMode helps us catch this bug
// Explanation: React StrictMode intentionally double-invokes the useEffect setup in development to help catch bugs exactly like this.
// Because there was no cleanup function, the first invocation started an interval, and the second started another, causing the count to increment by 2.
// Returning a cleanup function that calls `clearInterval` ensures the previous interval is destroyed before the new one is created.
