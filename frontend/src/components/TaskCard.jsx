import {
  Link
} from "react-router-dom";

import api from "../services/api";

export default function TaskCard({
  task,
  onChange
}) {


  const deleteTask =
    async () => {

      const confirmed =
        window.confirm(
          "Are you sure you want to delete this task?"
        );

      if (!confirmed) return;

      await api.delete(
        `/tasks/${task._id}`
      );

      onChange();

    };


  const toggleComplete =
    async () => {

      const status =
        task.status === "Completed"
          ? "Todo"
          : "Completed";

      await api.put(
        `/tasks/${task._id}`,
        {
          status
        }
      );

      onChange();

    };


  return (

    <div className="task-card">

      <div className="task-top">

        <h3>
          {task.title}
        </h3>

        <span
          className={
            `badge ${task.priority.toLowerCase()}`
          }
        >
          {task.priority}
        </span>

      </div>


      <p>
        {task.description ||
          "No description"}
      </p>


      <div className="task-meta">

        <span>
          {task.status}
        </span>

        <span>
          {task.category}
        </span>

        {task.dueDate && (

          <span>
            Due:{" "}
            {new Date(
              task.dueDate
            ).toLocaleDateString()}
          </span>

        )}

      </div>


      <div className="actions">

        <button
          className="btn success small"
          onClick={toggleComplete}
        >
          {task.status ===
          "Completed"
            ? "Reopen"
            : "Complete"}
        </button>


        <Link
          className="btn secondary small"
          to={`/tasks/${task._id}/edit`}
        >
          Edit
        </Link>


        <button
          className="btn danger small"
          onClick={deleteTask}
        >
          Delete
        </button>

      </div>

    </div>

  );
}