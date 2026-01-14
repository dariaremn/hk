
import React, { Component } from "react";

class TaskList extends Component {
  state = {
    tasks: [
      { id: 1, text: "Вивчити React" },
      { id: 2, text: "Написати домашнє завдання" },
      { id: 3, text: "Прочитати книгу" },
    ],
  };

  handleDelete = (id) => {
    this.setState({
      tasks: this.state.tasks.filter((task) => task.id !== id),
    });
  };

  render() {
    const { tasks } = this.state;

    if (tasks.length === 0) return <p>Список завдань порожній</p>;

    return (
      <div>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
            }}
          >
            <span>{task.text}</span>
            <button
              onClick={() => this.handleDelete(task.id)}
              style={{
                backgroundColor: "#ff4d4f",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
              
              }}
            >
              Видалити
            </button>
          </div>
        ))}
      </div>
    );
  }
}

export default TaskList;
