import React from 'react'
import TodoForm from './Components/TodoForm'
import TodoList from './Components/TodoList'

// import TodoItem from './Components/TodoItem'
// import TodoForm from './components/TodoForm'
// import TodoList from './components/TodoList'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 px-4">
      <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center text-green-600">Zustand Todo App</h1>
        <TodoForm />
        <TodoList />
      </div>
    </div>
  )
}

export default App
