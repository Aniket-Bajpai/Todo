import React, { use, useEffect, useState } from 'react'
import Chart from './Chart'

function Todo() {
    const [date, setDate] = useState("")
    const [todoInput, setTodoInput] = useState("")
    const [todos, setTodos] = useState([])
    const [editId, setEditId] = useState(null)
    const getDate = () => {
        const dt = new Date()
        const date = dt.getDate()
        const month = dt.toLocaleDateString("en-IN", {
            month: "long"
        })
        const weekday =  dt.toLocaleDateString("en-IN",{
            weekday:"long"
        })
        const todayDate = {date:date, month: month, weekday: weekday}
        setDate(todayDate)
    }

    useEffect(() => {
        getDate()
    },[])

   const handleInput = (e) => {
       setTodoInput(e.target.value)
   }

   const addTodo = () => {
    if(todoInput === "") return;
    const id = crypto.randomUUID()
        const data = {
            id: id,
            text : todoInput,
            completed : false
        }
        console.log(data)
        setTodoInput("")
        setTodos([...todos, data])
   }

   const DeleteTodo = id => {
        const filteredItem = todos.filter((curr, i) => {
            console.log(curr.id)
            return curr.id != id
        })
        setTodos(filteredItem)
   }

   const HandleEditTodo = id => {
        setEditId(id)
   }

   const handleUpdate = (e,id) => {
        const items = todos.map( curr => { 
           return curr.id === id ?  {...curr, text:e.target.value} : curr})
        setTodos(items)
   }

   const handleSave = () => {
        setEditId(null)
   }

   const checkTodo = (id) => {
       
        let checked =  todos.map( (curr, i) => {
            return curr.id === id ? {...curr, completed:!curr.completed } : curr
        })

        setTodos(checked)
   }

   let total = todos.length ;
   let completed = todos.filter(curr => curr.completed).length;

  return (
    <div className='container'>
      <div className='header'>
        <div className='date-time'>
            {date.date}, {date.weekday} {date.month}
        </div>
        <div className='todo-status'>
            <Chart  total ={total} completedTask = {completed} />
        </div>

        <div className='todo-container'>
            <div className='search-bar'>
                <input type='text' placeholder='Enter your todo....' value={todoInput} onChange ={ e => handleInput(e)} />
                <button onClick={addTodo}> Add</button>
            </div>
            <div className='todo-list'>
                {todos.length > 0 ?
                todos.map((curr, i) => {
                    return(
                        <div key={curr.id} className={`todo-item ${curr.completed ? "completed" : ""}`}>
                            <input type='checkbox' className='' onChange={() => checkTodo(curr.id)} />
                            {curr.id === editId ? <input type="text" value={curr.text} 
                                onChange={e => handleUpdate(e, curr.id)}
                            /> : <div>{curr.text}</div>}
                            <div className='btns'>
                                {
                                    curr.id === editId ? 
                                    <button onClick={() => handleSave()}>Save</button>
                                    :
                                    <button onClick={() => HandleEditTodo(curr.id)}>Edit</button>
                                

                                }
                                <button onClick={() => DeleteTodo(curr.id)}>Delete</button>
                            </div>
                        </div>
                    )
                })
                 : ""}
            </div>
        </div>
      </div>
    </div>
  )
}

export default Todo
