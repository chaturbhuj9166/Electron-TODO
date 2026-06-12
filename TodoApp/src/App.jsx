import { useState } from "react";

function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {

    if (!task.trim()) return;

    setTasks([...tasks, task]);

    setTask("");
  };

  const deleteTask = (index) => {

    setTasks(
      tasks.filter(
        (_, i) => i !== index
      )
    );
  };

  return (
    <div>

      <h1>Todo App</h1>

      <input
        value={task}
        onChange={(e) =>
          setTask(e.target.value)
        }
      />

      <button onClick={addTask}>
        Add
      </button>

      {tasks.map((item, index) => (

        <div key={index}>

          {item}

          <button
            onClick={() =>
              deleteTask(index)
            }
          >
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default App;