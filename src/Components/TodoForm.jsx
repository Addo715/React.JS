import React, { useState } from 'react'
// import { useTodoStore } from '../store/useTodoStore'
import { PlusCircle } from 'lucide-react'
import { useTodoStore } from '../Store/useTodoStore'

const TodoForm = () => {
  const [text, setText] = useState('')
  const addTodo = useTodoStore((state) => state.addTodo)


  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a todo..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition flex items-center gap-1"
      >
        <PlusCircle size={20} />
        Add
      </button>
    </form>
  )
}

export default TodoForm
