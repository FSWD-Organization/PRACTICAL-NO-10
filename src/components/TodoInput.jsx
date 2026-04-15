import { useState } from 'react'

function TodoInput({ addTodo }) {
  // State for input field
  const [input, setInput] = useState('')

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault() // Prevent page reload
    
    // Check if input is not empty (trim removes spaces)
    if (input.trim() !== '') {
      addTodo(input) // Add the task
      setInput('') // Clear input field
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <input
        type="text"
        className="todo-input"
        placeholder="Enter a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)} // Update state on typing
      />
      <button type="submit" className="add-button">
        Add Task
      </button>
    </form>
  )
}

export default TodoInput