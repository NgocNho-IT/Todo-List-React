import React, { useState, useEffect, useRef } from "react";
import "../TodoApp.css";

const TodoApp = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Go to supermarket", status: "in-progress" },
    { id: 2, text: "Do my homework", status: "in-progress" },
    { id: 3, text: "Play game", status: "done" },
  ]);

  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);

  const [inputValue, setInputValue] = useState("");
  const [editText, setEditText] = useState("");
  const [selectedTodoId, setSelectedTodoId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const inputRef = useRef(null);

  useEffect(() => {
    if (showCreateDialog || showUpdateDialog) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [showCreateDialog, showUpdateDialog]);

  const handleCreate = () => {
    if (inputValue.trim() === "") {
      setErrorMessage("Please enter todo name!!");
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      status: "in-progress",
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
    setErrorMessage("");
    setShowCreateDialog(false);
  };

  const handleDelete = () => {
    setTodos(todos.filter((todo) => todo.id !== selectedTodoId));
    setShowDeleteDialog(false);
  };

  const handleEdit = (id, currentText) => {
    setSelectedTodoId(id);
    setEditText(currentText);
    setShowUpdateDialog(true);
    setErrorMessage("");
  };

  const handleSave = () => {
    if (editText.trim() === "") {
      setErrorMessage("Please enter todo name!!");
      return;
    }
    const original = todos.find((t) => t.id === selectedTodoId);
    if (original.text === editText.trim()) {
      setShowUpdateDialog(false);
      return;
    }
    setTodos(
      todos.map((todo) =>
        todo.id === selectedTodoId ? { ...todo, text: editText } : todo,
      ),
    );
    setShowUpdateDialog(false);
  };

  const toggleStatus = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, status: todo.status === "done" ? "in-progress" : "done" }
          : todo,
      ),
    );
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesFilter = filter === "all" || todo.status === filter;
    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1 className="todo-title">TODO</h1>

        <div className="input-section">
          <input
            type="text"
            className="todo-input"
            placeholder="Input search key"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="create-btn"
            onClick={() => setShowCreateDialog(true)}
          >
            Create
          </button>
        </div>

        <div className="filter-section">
          <button
            className={`filter-btn ${filter === "all" ? "active-all" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === "done" ? "active-done" : ""}`}
            onClick={() => setFilter("done")}
          >
            Done
          </button>
          <button
            className={`filter-btn ${filter === "in-progress" ? "active-progress" : ""}`}
            onClick={() => setFilter("in-progress")}
          >
            In-progress
          </button>
        </div>

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="no-result">No search found</p>
          ) : (
            filteredTodos.map((item) => (
              <div key={item.id} className="todo-item">
                <span
                  className={`todo-text ${item.status === "done" ? "completed" : ""}`}
                  onClick={() => toggleStatus(item.id)}
                >
                  {item.text}
                </span>
                <div className="action-buttons">
                  <button
                    className="delete-btn"
                    onClick={() => {
                      setSelectedTodoId(item.id);
                      setShowDeleteDialog(true);
                    }}
                  >
                    🗑️
                  </button>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(item.id, item.text)}
                  >
                    📝
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create Dialog */}
      {showCreateDialog && (
        <div className="dialog">
          <h3>Create new todo</h3>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter todo..."
          />
          {errorMessage && <p className="error">{errorMessage}</p>}
          <button onClick={handleCreate}>Create</button>
          <button onClick={() => setShowCreateDialog(false)}>Close</button>
        </div>
      )}

      {/* Delete Dialog */}
      {showDeleteDialog && (
        <div className="dialog">
          <h3>Delete this todo</h3>
          <p>Are you sure you want to delete this todo?</p>
          <p>This action cannot be undone.</p>
          <button className="dialog-delete-btn" onClick={handleDelete}>
            Delete
          </button>
          <button onClick={() => setShowDeleteDialog(false)}>Cancel</button>
        </div>
      )}

      {/* Update Dialog */}
      {showUpdateDialog && (
        <div className="dialog">
          <h3>Update todo</h3>
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
          {errorMessage && <p className="error">{errorMessage}</p>}
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setShowUpdateDialog(false)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default TodoApp;
