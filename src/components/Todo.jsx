import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo, updateTodo } from '../features/todoSlice'

function Todos() {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

    const [editid, seteditid] = useState(null)
    const [newtext, setnewtext] = useState('')

    const handlesave = (id) => {
      if (newtext.trim() === '') return;
      dispatch(updateTodo({ id: id, text: newtext }))
      seteditid(null)
      setnewtext('')
    }

  return (
    <div className="w-full max-w-2xl mx-auto mt-7 px-4">
      <ul className="list-none flex flex-col gap-y-3">
        {todos.map((todo) => {
          const isTodoEditable = editid === todo.id;

          return (
            <li
              key={todo.id}
              className="flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm 
              shadow-white/50 duration-300 text-black bg-[#dbc4ec]"
            >
              {/* Text Input Box */}
              <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg font-medium
                   text-black transition-all focus:outline-blue-600 ${
                  isTodoEditable ? "border-black/10 bg-white/30 px-2" : "border-transparent"
                }`}
                value={isTodoEditable ? newtext : todo.text}
                onChange={(e) => setnewtext(e.target.value)}
                readOnly={!isTodoEditable}
              />

              {/*Edit and Save button*/}
              <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center
                 items-center bg-gray-200 hover:bg-orange-200 hover:scale-95 shrink-0 cursor-pointer"
                onClick={() => {
                  if (isTodoEditable) {
                    handlesave(todo.id);
                  } else {
                    seteditid(todo.id);
                    setnewtext(todo.text); 
                  }
                }}
              >
                {isTodoEditable ? "📁" : "✏️"}
              </button>

             {/*Delete Button*/}
              <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center
                items-center bg-red-300 hover:bg-red-200 hover:scale-95 shrink-0 cursor-pointer"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                ❌
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  )
}

export default Todos
