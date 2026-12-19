import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");

  const [todos, setTodos] = useState([]);

  const [darkMode, setDarkMode] = useState(false);

  const [editId, setEditId] = useState(null);

  const [filter, setFilter] = useState("all");

  // ADD / UPDATE TASK
  function addTodo() {
    if (task.trim() === "") return;

    const currentTime = new Date().toLocaleString();

    // UPDATE
    if (editId !== null) {
      const updatedTodos = todos.map((todo) =>
        todo && todo.id === editId
          ? {
              ...todo,
              text: task,
            }
          : todo
      );

      setTodos(updatedTodos);

      setEditId(null);
    }

    // ADD
    else {
      const newTodo = {
        id: Date.now(),
        text: task,
        time: currentTime,
        completed: false,
      };

      setTodos([...todos, newTodo]);
    }

    setTask("");
  }

  // DELETE
  function deleteTodo(id) {
    const updatedTodos = todos.map((todo) =>
      todo && todo.id === id
        ? null
        : todo
    );

    setTodos(updatedTodos);
  }

  // EDIT
  function editTodo(id) {
    const selectedTodo = todos.find(
      (todo) => todo && todo.id === id
    );

    if (!selectedTodo || selectedTodo.complete) {
      return;
    }
    setTask(selectedTodo.text);

    setEditId(id);
  }

  // COMPLETE
  function toggleComplete(id) {
    const updatedTodos = todos.map((todo) =>
      todo && todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
          }
        : todo
    );

    setTodos(updatedTodos);
  }

  // FILTER
  const filteredTodos = todos.filter((todo) => {
    // deleted task remove from filter buttons
    if (todo === null) return true;

    if (filter === "completed") {
      return todo.completed;
    }

    if (filter === "pending") {
      return !todo.completed;
    }

    return true;
  });

  useEffect(() => {
    console.table(todos);
  }, [todos]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#111" : "#f1f1f1",
        color: darkMode ? "white" : "black",
        transition: "0.3s",
        paddingTop: "30px",
        fontFamily: "Times New Roman",
      }}
    >
      {/* TITLE */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "50px",
          marginBottom: "30px",
        }}
      >
        Todo List App
      </h1>

      {/* DARK MODE */}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          style={{
            padding: "15px 30px",
            borderRadius: "8px",
            border: "1px solid gray",
            cursor: "pointer",
            fontSize: "18px",
            marginBottom: "30px",
          }}
        >
          {darkMode
            ? "Light Mode ☀️"
            : "Dark Mode 🌙"}
        </button>
      </div>

      {/* INPUT */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) =>
            setTask(e.target.value)
          }
          style={{
            width: "350px",
            padding: "15px",
            borderRadius: "6px",
            border: "1px solid gray",
            fontSize: "18px",
            outline: "none",
          }}
        />

        <button
          onClick={addTodo}
          style={{
            padding: "15px 25px",
            borderRadius: "6px",
            border: "1px solid gray",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          {editId !== null
            ? "Update"
            : "Add"}
        </button>
      </div>

      {/* FILTER BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "40px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setFilter("all")}
          style={{
            padding: "12px 25px",
            borderRadius: "6px",
            border: "1px solid gray",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          All Tasks
        </button>

        <button
          onClick={() =>
            setFilter("completed")
          }
          style={{
            padding: "12px 25px",
            borderRadius: "6px",
            border: "1px solid gray",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Completed Tasks
        </button>

        <button
          onClick={() =>
            setFilter("pending")
          }
          style={{
            padding: "12px 25px",
            borderRadius: "6px",
            border: "1px solid gray",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Pending Tasks
        </button>
      </div>

      {/* TODOS */}
      <div
        style={{
          marginTop: "40px",
        }}
      >
        {filteredTodos.map((todo, index) => {

          // DELETED TASK
          if (todo === null) {
            return null;
          }

          return (
            <div
              key={todo.id}
              style={{
                width: "500px",
                margin: "20px auto",
                padding: "20px",
                borderRadius: "10px",
                background: darkMode
                  ? "#222"
                  : "white",

                boxShadow:
                  "0 2px 10px rgba(0,0,0,0.2)",
              }}
            >
              {/* TOP */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    toggleComplete(todo.id)
                  }
                />

                <h2
                  style={{
                    textDecoration:
                      todo.completed
                        ? "line-through"
                        : "none",

                    opacity: todo.completed
                      ? 0.5
                      : 1,
                  }}
                >
                  {todo.text}
                  {/* {index} - {todo.text} */}
                </h2>
              </div>

              {/* TIME */}
              <p
                style={{
                  marginTop: "10px",
                  fontSize: "14px",
                }}
              >
                Added : {todo.time}
              </p>

              {/* BUTTONS */}
              <div
                style={{
                  marginTop: "15px",
                }}
              >
                <button
                  disabled={todo.completed}
                  onClick={() =>
                    editTodo(todo.id)
                  } 
                /* <button
                  onClick={() =>
                    editTodo(todo.id)
                  } */
                  style={{
                    padding: "10px 20px",
                    marginRight: "10px",
                    borderRadius: "5px",
                    border: "1px solid gray",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteTodo(todo.id)
                  }
                  style={{
                    padding: "10px 20px",
                    borderRadius: "5px",
                    border: "1px solid gray",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
