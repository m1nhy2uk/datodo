import { useState } from 'react'

function App() {
    const [todos, setTodos] = useState([
        { todo: '할 일 1', completed: false },
        { todo: '할 일 2', completed: false },
        { todo: '할 일 3', completed: false },
    ])

    const handleOnSubmit = (e) => {
        e.preventDefault()

        const form = e.target

        if (!form.todo.value) {
            alert('할 일을 입력해주세요.')
            return
        }
        setTodos([...todos, { todo: form.todo.value, completed: false }])
    }

    const deleteTodo = (selectedIndex) => {
        const newTodos = todos.filter((item, i) => i !== selectedIndex)
        setTodos(newTodos)
    }

    const toggleTodo = (selectedIndex) => {
        const newTodos = todos.map((item, i) => (selectedIndex == i ? { ...item, completed: !item.completed } : item))
        setTodos(newTodos)
    }

    return (
        <>
            <form onSubmit={handleOnSubmit}>
                <input type="text" name="todo" />
                <button>추가</button>
            </form>
            <ul>
                {todos.map((item, i) => (
                    <li key={i}>
                        <input type="checkbox" onChange={() => toggleTodo(i)} checked={item.completed} />
                        <span>{item.todo}</span>
                        <button onClick={() => deleteTodo(i)}>삭제</button>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default App
