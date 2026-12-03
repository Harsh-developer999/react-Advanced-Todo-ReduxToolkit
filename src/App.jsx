import AddTodo from './components/AddTodo'
import Todo from './components/Todo'

function App() {
  return (
    <div className="bg-gray-900 min-h-screen p-8 text-center">
      <h1 className="text-4xl text-white font-bold">Advanced Todo Application</h1>
      <AddTodo />
      <Todo />
    </div>
  )
}

export default App

