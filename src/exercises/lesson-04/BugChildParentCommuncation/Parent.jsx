import { useState } from 'react';
import Child from './Child';

export default function Parent() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>Parent-Child Communication</h2>
      <p>Counter: {count}</p>
      <Child onIncrement={increment} />
    </div>
  );
}

// Explanation:
// In React, data flows down. To allow a child component to update its parent's state,
// we pass a callback function (`increment`) down as a prop (`onIncrement`).
// When the child calls this prop, the parent's state is updated and it re-renders.
