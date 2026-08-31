import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  if (loading) {
    return <h2>Loading tasks...</h2>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Tasks</h1>

        <Link to="/tasks/new" className="btn">
          + Create Task
        </Link>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h2>No tasks yet</h2>
          <p>Create your first task to get started.</p>

          <Link to="/tasks/new" className="btn">
            Create Task
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <div className="task-card" key={task._id}>
              <h2>{task.title}</h2>

              <p>{task.description}</p>

              <p>
                <strong>Status:</strong> {task.status}
              </p>

              <p>
                <strong>Priority:</strong> {task.priority}
              </p>

              <p>
                <strong>Category:</strong> {task.category}
              </p>

              <div className="task-actions">
                <Link
                  to={`/tasks/edit/${task._id}`}
                  className="btn"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;