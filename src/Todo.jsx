import "./index.css";
import { useState } from "react";

function Todo() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrUpdate = () => {
    if (text.trim() === "") return;

    if (editIndex !== null) {
      const updatedList = [...list];
      updatedList[editIndex] = text;
      setList(updatedList);
      setEditIndex(null);
    } else {
      setList([...list, text]);
    }

    setText("");
  };

  const handleDelete = (indexToDelete) => {
    const filteredList = list.filter((_, index) => index !== indexToDelete);
    setList(filteredList);
  };

  const handleEdit = (task, index) => {
    setText(task);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h1>My Todo List</h1>

      <div className="inputSection">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          placeholder="Enter your task"
        />

        <button onClick={handleAddOrUpdate}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <div className="taskList">
        {list.map((task, index) => (
          <div className="todoCard" key={index}>
            <p>{task}</p>

            <div className="btnGroup">
              <button
                className="editBtn"
                onClick={() => handleEdit(task, index)}
              >
                Edit
              </button>

              <button
                className="deleteBtn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;