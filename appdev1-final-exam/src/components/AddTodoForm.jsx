import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTodo } from "../features/todos/todosSlice.js"

function AddTodoForm () {
  const [title, setTitle] = useState("")
  const dispatch = useDispatch()
const handleAdd = () => {
    if (title.trim() === "") return
    dispatch(addTodo(title))
    setTitle("")
  }

  return (
    <form>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a task."
        className="todo-input"
      />
      <button onClick={handleAdd} className="todo-btn">I Got This!</button>
    </form>
  )
}

export default AddTodoForm
