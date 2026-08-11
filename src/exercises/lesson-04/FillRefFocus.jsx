// TOPIC: Correct useRef usage to control DOM elements
// TASK: Implement focusing an input field when the button is clicked.
import { useRef } from 'react';

export default function FillRefFocus() {
  const inputRef = useRef(null);

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <h2>useRef: Focusing an Input</h2>

      <input ref={inputRef} type="text" placeholder="Type here..." />

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// Explanation:
// We used the `useRef` hook to get direct access to the DOM node of the `<input>` element.
// By attaching `ref={inputRef}` to the input, React assigns the DOM element to `inputRef.current`.
// In our click handler, we can then imperatively call the native `.focus()` method on it.
