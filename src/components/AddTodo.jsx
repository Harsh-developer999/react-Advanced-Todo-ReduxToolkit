import React, {useState} from 'react'
import {useDispatch} from 'react-redux'
import {addTodo} from '../features/todoSlice' 

function AddTodo() {

    const [input, setInput] = useState('')
    const dispatch = useDispatch()

    const addTodoHandler = (e) => {
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }

  return (
    <form onSubmit={addTodoHandler} className="space-x-3 mt-12">
      <input
        type="text"
        placeholder = "Write a Todo...."
        className="bg-gray-800 rounded border border-gray-700
         focus:border-blue-400 focus:ring-2 focus:ring-indigo-900
         text-base outline-none text-gray-300 py-2 px-4 leading-8 
         transition-colors duration-200 ease-in-out"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="text-white bg-indigo-500 border-0 py-2 px-4
        focus:outline-none hover:bg-indigo-600 rounded text-lg cursor-pointer transition-all
        duration-200 hover:scale-95"
      >
        Add Todo
      </button>
    </form>
  )
}

export default AddTodo;
