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

// import { useState } from "react";
// import { useEffect} from "react";

// function App() {
//   const [task, setTask] = useState("");

//   const [todos, setTodos] = useState([]);

//   const [darkMode, setDarkMode] = useState(false);

//   const [editId, setEditId] = useState(null);

//   const [filter, setFilter] = useState("all");

//   // ADD / UPDATE TASK
//   function addTodo() {
//     if (task.trim() === "") return;

//     const currentTime = new Date().toLocaleString();

//     // UPDATE
//     if (editId !== null) {
//       const updatedTodos = todos.map((todo) =>
//         todo.id === editId
//           ? {
//               ...todo,
//               text: task,
//             }
//           : todo
//       );

//       setTodos(updatedTodos);

//       setEditId(null);
//     }

//     // ADD
//     else {
//       const newTodo = {
//         id: Date.now(),
//         text: task,
//         time: currentTime,
//         completed: false,
//       };

//       setTodos([...todos, newTodo]);
//     }

//     setTask("");
//   }

//   // DELETE
//   function deleteTodo(id) {
//     const updatedTodos = todos.filter(
//       (todo) => todo.id !== id
//     );

//     setTodos(updatedTodos);
//   }

//   // EDIT
//   function editTodo(id) {
//     const selectedTodo = todos.find(
//       (todo) => todo.id === id
//     );

//     setTask(selectedTodo.text);

//     setEditId(id);
//   }

//   // COMPLETE
//   function toggleComplete(id) {
//     const updatedTodos = todos.map((todo) =>
//       todo.id === id
//         ? {
//             ...todo,
//             completed: !todo.completed,
//           }
//         : todo
//     );

//     setTodos(updatedTodos);
//   }

//   // FILTER
//   const filteredTodos = todos.filter((todo) => {
//     if (filter === "completed") {
//       return todo.completed;
//     }

//     if (filter === "pending") {
//       return !todo.completed;
//     }

//     return true;
    
//   });
//   useEffect(() => {
//   console.table(todos);
// }, [todos]);

//     //  console.log(todos);
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: darkMode ? "#111" : "#f1f1f1",
//         color: darkMode ? "white" : "black",
//         transition: "0.3s",
//         paddingTop: "30px",
//         fontFamily: "Times New Roman",
//       }}
//     >
//       {/* TITLE */}
//       <h1
//         style={{
//           textAlign: "center",
//           fontSize: "50px",
//           marginBottom: "30px",
//           fontFamily: "Times New Roman",
//         }}
//       >
//         Todo List App
//       </h1>

//       {/* DARK MODE */}
//       <div style={{ textAlign: "center" }}>
//         <button
//           onClick={() =>
//             setDarkMode(!darkMode)
//           }
//           style={{
//             padding: "15px 30px",
//             borderRadius: "8px",
//             border: "1px solid gray",
//             cursor: "pointer",
//             fontSize: "18px",
//             marginBottom: "30px",
//             fontFamily: "Times New Roman",
//           }}
//         >
//           {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
//         </button>
//       </div>

//       {/* INPUT SECTION */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           gap: "10px",
//           fontFamily: "Times New Roman",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="Enter task"
//           value={task}
//           onChange={(e) =>
//             setTask(e.target.value)
//           }
//           style={{
//             width: "350px",
//             padding: "15px",
//             borderRadius: "6px",
//             border: "1px solid gray",
//             fontSize: "18px",
//             outline: "none",
//             fontFamily: "Times New Roman",
//           }}
//         />

//         <button
//           onClick={addTodo}
//           style={{
//             padding: "15px 25px",
//             borderRadius: "6px",
//             border: "1px solid gray",
//             cursor: "pointer",
//             fontSize: "18px",
//             fontFamily: "Times New Roman",
//           }}
//         >
//           {editId !== null
//             ? "Update"
//             : "Add"}
//         </button>
//       </div>

//       {/* FILTER BUTTONS */}
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           gap: "15px",
//           marginTop: "40px",
//           flexWrap: "wrap",
//         }}
//       >
//         <button
//           onClick={() => setFilter("all")}
//           style={{
//             padding: "12px 25px",
//             borderRadius: "6px",
//             border: "1px solid gray",
//             cursor: "pointer",
//             fontSize: "16px",
//             fontFamily: "Times New Roman",
//           }}
//         >
//           All Tasks
//         </button>

//         <button
//           onClick={() =>
//             setFilter("completed")
//           }
//           style={{
//             padding: "12px 25px",
//             borderRadius: "6px",
//             border: "1px solid gray",
//             cursor: "pointer",
//             fontSize: "16px",
//             fontFamily: "Times New Roman",
//           }}
//         >
//           Completed Tasks
//         </button>

//         <button
//           onClick={() =>
//             setFilter("pending")
//           }
//           style={{
//             padding: "12px 25px",
//             borderRadius: "6px",
//             border: "1px solid gray",
//             cursor: "pointer",
//             fontSize: "16px",
//             fontFamily: "Times New Roman",
//           }}
//         >
//           Pending Tasks
//         </button>
//       </div>

//       {/* TODOS */}
//       <div
//         style={{
//           marginTop: "40px",
//         }}
//       >
//         {filteredTodos.map((todo) => (
//           <div
//             key={todo.id}
//             style={{
//               width: "500px",
//               margin: "20px auto",
//               padding: "20px",
//               borderRadius: "10px",
//               background: darkMode
//                 ? "#222"
//                 : "white",

//               boxShadow:
//                 "0 2px 10px rgba(0,0,0,0.2)",
//             }}
//           >
//             {/* TOP */}
//             <div
//               style={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "10px",
//               }}
//             >
//               <input
//                 type="checkbox"
//                 checked={todo.completed}
//                 onChange={() =>
//                   toggleComplete(todo.id)
//                 }
//               />

//               <h2
//                 style={{
//                   textDecoration:
//                     todo.completed
//                       ? "line-through"
//                       : "none",

//                   opacity: todo.completed
//                     ? 0.5
//                     : 1,
//                 }}
//               >
//                 {todo.text}
//               </h2>
//             </div>

//             {/* TIME */}
//             <p
//               style={{
//                 marginTop: "10px",
//                 fontSize: "14px",
//               }}
//             >
//               Added : {todo.time}
//             </p>

//             {/* BUTTONS */}
//             <div
//               style={{
//                 marginTop: "15px",
//               }}
//             >
//               <button
//                 onClick={() =>
//                   editTodo(todo.id)
//                 }
//                 style={{
//                   padding: "10px 20px",
//                   marginRight: "10px",
//                   borderRadius: "5px",
//                   border: "1px solid gray",
//                   cursor: "pointer",
//                 }}
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() =>
//                   deleteTodo(todo.id)
//                 }
//                 style={{
//                   padding: "10px 20px",
//                   borderRadius: "5px",
//                   border: "1px solid gray",
//                   cursor: "pointer",
//                 }}
//               >
//                 Delete
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;


// import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);
//   const [editIndex, setEditIndex] = useState(null);
//   const [darkMode, setDarkMode] = useState(false);
//   const[filter,setFilter] = useState("all");

//   function addTodo() {
//     if (task.trim() === "") return;

//     const currentDate = new Date().toLocaleString();

//     if (editIndex !== null) {
//       const updatedTodos = [...todos];

//       updatedTodos[editIndex].text = task;

//       setTodos(updatedTodos);
//       setEditIndex(null);
//     } else {
//       setTodos([
//         ...todos,
//         {
//           id: Date.now(),
//           text: task,
//           time: currentDate,
//           completed: false,
//         },
//       ]);
//     }

//     setTask("");
//   }

//   function deleteTodo(index) {
//     const updatedTodos = todos.filter((_, i) => i !== index);

//     setTodos(updatedTodos);
//   }

//   function editTodo(index) {
//     setTask(todos[index].text);
//     setEditIndex(index);
//   }
//   function toggleComplete(index){
//     const updatedTodos = [...todos];
//     updatedTodos[index].completed = 
//     !updatedTodos[index].completed;
//     setTodos(updatedTodos);
//   }
//   const filteredTodos = todos.filter((todo) => {
//   if (filter === "completed") {
//     return todo.completed;
//   }

//   if (filter === "pending") {
//     return !todo.completed;
//   }

//   return true;
// });

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: "30px",
//         textAlign: "center",
//         backgroundColor: darkMode ? "#111" : "#f5f5f5",
//         color: darkMode ? "white" : "black",
//         transition: "0.3s",
//       }}
//     >
//       <h1>Todo List App</h1>

//       <button
//         onClick={() => setDarkMode(!darkMode)}
//         style={{
//           marginBottom: "20px",
//           padding: "10px",
//           cursor: "pointer",
//         }}
//       >
//         {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
//       </button>

//       <br />

//       <input
//         type="text"
//         placeholder="Enter task"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         style={{
//           padding: "10px",
//           width: "250px",
//         }}
//       />

//       <button
//         onClick={addTodo}
//         style={{
//           marginLeft: "10px",
//           padding: "10px",
//           cursor: "pointer",
//         }}
//       >
//         {editIndex !== null ? "Update" : "Add"}
//       </button>

//       <div style={{ marginTop: "30px" }}>
//         {filteredTodos.map((todo, index) => (
//           <div
//             key={index}
//             style={{
//               background: darkMode ? "#222" : "white",
//               padding: "15px",
//               margin: "10px auto",
//               width: "350px",
//               borderRadius: "10px",
//               boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
//             }}
//           >
//             <input 
//             type="checkbox"
//             checked={todo.completed}
//             onChange={() => toggleComplete(index)}
//             />
//             {/* <h3>{todo.text}</h3> */}
//             <h3
//               style={{
//                 textDecoration: todo.completed
//                   ? "line-through"
//                   : "none",

//                 opacity: todo.completed ? 0.5 : 1,
//               }}
//             >
//               {todo.text}
//             </h3>

//             <p style={{ fontSize: "14px" }}>
//               Added: {todo.time}
//             </p>
              
//               <div style={{marginTop:"20px"}}>
//                 <button onClick={()=> setFilter("all")}
//                 style={{margin: "5px", padding: "8px"}}>
//                   All </button>

//                 <button onClick={()=> setFilter("Completed")}
//                 style={{margin: "5px", padding: "8px"}}>
//                   Completed </button>

//                 <button onClick={()=> setFilter("Pending ")}
//                 style={{margin: "5px", padding: "8px"}}>
//                   Pending </button>
              
//               </div>

//             <button
//               onClick={() => editTodo(index)}
//               style={{
//                 marginRight: "10px",
//                 padding: "8px",
//                 cursor: "pointer",
//               }}
//             >
//               Edit
//             </button>

//             <button
//               onClick={() => deleteTodo(index)}
//               style={{
//                 padding: "8px",
//                 cursor: "pointer",
//               }}
//             >
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);

//   function addTodo() {
//     if (task.trim() === "") return;

//     setTodos([...todos, task]);
//     setTask("");
//   }

//   function deleteTodo(index) {
//     const updatedTodos = todos.filter((_, i) => i !== index);

//     setTodos(updatedTodos);
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h1>Todo List App</h1>

//       <input
//         type="text"
//         placeholder="Enter task"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={addTodo} style={{ marginLeft: "10px" }}>
//         Add
//       </button>

//       <ul style={{ listStyle: "none", padding: 0 }}>
//         {todos.map((todo, index) => (
//           <li key={index} style={{ marginTop: "10px" }}>
//             {todo}

//             <button
//               onClick={() => deleteTodo(index)}
//               style={{ marginLeft: "10px" }}
//             >
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;