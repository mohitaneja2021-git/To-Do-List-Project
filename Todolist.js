import { useState } from 'react';
import './todolist.css';

function Todolist2() {
  const [tolist, setTolist] = useState([]);

  // Add Task
  const saveToDoList = (event) => {
    event.preventDefault();

    const toname = event.target.toname.value.trim();

    if (toname === "") {
      alert("Please enter a task");
      return;
    }

    if (!tolist.includes(toname)) {
      const finalDolist = [...tolist, toname];
      setTolist(finalDolist);
      event.target.reset();
    } else {
      alert("ToDo Name Already Exists...");
    }
  };

  // Delete Task
  const deleteTask = (index) => {
    const newList = tolist.filter((item, i) => i !== index);
    setTolist(newList);
  };

  return (
    <div className="todo-container">

      <h1>TO DO LIST</h1>

      <form onSubmit={saveToDoList}>
        <input
          type="text"
          name="toname"
          placeholder="Enter a todolist"
        />

        <button className="save-btn" type="Submit">
          Save
        </button>
      </form>

      <ul>
        {tolist.map((item, index) => (
          <li key={index}>
            <span>{item}</span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              &times;
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default Todolist2;