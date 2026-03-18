import { useState } from 'react'

function App() {
    const [todos, setTodos] = useState(['할 일 1', '할 일 2', '할 일 3'])

    const handleOnSubmit = (e) => {
        e.preventDefault()

        const form = e.target
        console.log(form.todo.value)

        if (!form.todo.value) {
            alert('할 일을 입력해주세요.')
            return
        }
        setTodos([...todos, form.todo.value])
    }

    return (
        <>
            <form onSubmit={handleOnSubmit}>
                <input type="text" name="todo" />
                <button>추가</button>
            </form>
            <ul>
                {todos.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </>
    )
}

export default App
