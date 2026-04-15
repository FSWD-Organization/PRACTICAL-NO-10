import { useState } from 'react'
import TodoInput from './TodoInput'
import TodoItem from './TodoItem'

function TodoApp() {
  // State to store all tasks
  // Each task is an object with: id, text, completed
  const [todos, setTodos] = useState([])

  // Function to add a new task
  const addTodo = (text) => {
    // Create new task object
    const newTodo = {
      id: Date.now(), // Unique ID using timestamp
      text: text,
      completed: false
    }
    
    // Add new task to existing tasks
    setTodos([...todos, newTodo])
  }

  // Function to delete a task
  const deleteTodo = (id) => {
    // Filter out the task with matching id
    const filteredTodos = todos.filter(todo => todo.id !== id)
    setTodos(filteredTodos)
  }

  // Function to toggle task completion
  const toggleComplete = (id) => {
    // Map through todos and toggle the completed status
    const updatedTodos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed }
      }
      return todo
    })
    setTodos(updatedTodos)
  }

  return (
    <div className="todo-container">
      <h1 className="todo-title">📝 My To-Do List</h1>
      
      {/* Input component for adding tasks */}
      <TodoInput addTodo={addTodo} />
      
      {/* Display message if no tasks */}
      {todos.length === 0 ? (
        <p className="empty-message">No tasks yet. Add one above! 🎯</p>
      ) : (
        <div className="todo-list">
          {/* Map through all todos and display them */}
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />
          ))}
        </div>
      )}

      {/* Task counter */}
      <div className="todo-footer">
        <p>Total Tasks: {todos.length}</p>
        <p>Completed: {todos.filter(todo => todo.completed).length}</p>
      </div>
    </div>
  )
}

export default TodoApp