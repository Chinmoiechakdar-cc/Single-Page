
function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="task-item">
      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="task-actions">
        <button
          onClick={() => toggleTask(task.id)}
          className="complete-btn"
        >
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
