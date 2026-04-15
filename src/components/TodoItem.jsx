function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className="todo-item">
      {/* Checkbox to mark task as complete */}
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      
      {/* Task text - strike through if completed */}
      <span 
        className={todo.completed ? 'todo-text completed' : 'todo-text'}
      >
        {todo.text}
      </span>
      
      {/* Delete button */}
      <button
        className="delete-button"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  )
}

export default TodoItem