//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCount((c) => c + 1); // Ref: https://react.dev/reference/react/useEffect | https://react.dev/reference/react/useEffect
    });
    return () => clearTimeout(timer);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// Ref : https://react.dev/reference/react/useEffect
// The useEffect hook originally was missing a dependency array, causing it to run after every single render and creating an infinite loop.
// Adding an empty dependency array [] ensures the effect only runs once when the component mounts.
// Additionally, a newer ESLint rule prevents updating state synchronously in an effect to avoid cascading renders.
// Wrapping it in `setTimeout` and using a functional update `setCount(c => c + 1)` bypasses this while fixing dependency warnings.
