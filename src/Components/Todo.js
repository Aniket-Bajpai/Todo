import React, { useEffect, useState } from "react";
import Chart from "./Chart";

function Todo() {
  const [date, setDate] = useState({});
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const dt = new Date();

    setDate({
      date: dt.getDate(),
      month: dt.toLocaleDateString("en-IN", {
        month: "long",
      }),
      weekday: dt.toLocaleDateString("en-IN", {
        weekday: "long",
      }),
    });
  }, []);

  const handleInput = (e) => {
    setTodoInput(e.target.value);
  };

  const addTodo = () => {
    if (todoInput.trim() === "") return;

    const newTodo = {
      id: crypto.randomUUID(),
      text: todoInput,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setTodoInput("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEditTodo = (id) => {
    setEditId(id);
  };

  const handleUpdate = (e, id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              text: e.target.value,
            }
          : todo
      )
    );
  };

  const handleSave = () => {
    setEditId(null);
  };

  const checkTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  return (
    <div className="container">
      <div className="header">
        {/* Header */}

        <div className="header-info">
          <div className="date-time">
            <h1>{date.weekday}</h1>
            <p>
              {date.date} {date.month}
            </p>
          </div>

          <div className="todo-status">
            <Chart total={total} completedTask={completed} />

            <div className="status-text">
              <div>
                <span>{completed}</span>
                <small>Completed</small>
              </div>

              <div>
                <span>{pending}</span>
                <small>Pending</small>
              </div>

              <div>
                <span>{total}</span>
                <small>Total</small>
              </div>
            </div>
          </div>
        </div>

        {/* Todo Section */}

        <div className="todo-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={todoInput}
              onChange={handleInput}
              onKeyDown={(e) => {
                if (e.key === "Enter") addTodo();
              }}
            />

            <button onClick={addTodo}>Add</button>
          </div>

          <div className="todo-list">
            {todos.length === 0 ? (
              <div className="empty-state">
                <h3>No tasks yet</h3>
                <p>Start by adding your first task.</p>
              </div>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className={`todo-item ${
                    todo.completed ? "completed" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => checkTodo(todo.id)}
                  />

                  {todo.id === editId ? (
                    <input
                      type="text"
                      value={todo.text}
                      onChange={(e) => handleUpdate(e, todo.id)}
                    />
                  ) : (
                    <div className="todo-text">{todo.text}</div>
                  )}

                  <div className="btns">
                    {todo.id === editId ? (
                      <button onClick={handleSave}>Save</button>
                    ) : (
                      <button onClick={() => handleEditTodo(todo.id)}>
                        Edit
                      </button>
                    )}

                    <button onClick={() => deleteTodo(todo.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todo;