import React from 'react'
// import { useTodoStore } from '../store/useTodoStore'
import { useTodoStore } from '../Store/useTodoStore'    
import TodoItem from './TodoItem'

const TodoList = () => {
  const todos = useTodoStore((state) => state.todos)

  if (todos.length === 0) return <p className="text-gray-500">No todos yet.</p>

  return (
    <ul className="space-y-3">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}

export default TodoList
