import {
  useEffect,
  useState
} from "react";

import {
  Link
} from "react-router-dom";

import api from "../services/api";

import {
  useAuth
} from "../context/AuthContext";

export default function Dashboard() {

  const {
    user
  } = useAuth();

  const [tasks, setTasks] =
    useState([]);


  const loadTasks =
    async () => {

      try {

        const response =
          await api.get("/tasks");

        setTasks(
          response.data
        );

      } catch (error) {

        console.error(error);

      }

    };


  useEffect(() => {

    loadTasks();

  }, []);


  const total =
    tasks.length;

  const todo =
    tasks.filter(
      task =>
        task.status === "Todo"
    ).length;

  const progress =
    tasks.filter(
      task =>
        task.status === "In Progress"
    ).length;

  const completed =
    tasks.filter(
      task =>
        task.status === "Completed"
    ).length;


  return (

    <main className="container">

      <div className="page-header">

        <div>

          <h1>
            Hello, {user?.name} 👋
          </h1>

          <p className="muted">
            Here is your task overview.
          </p>

        </div>


        <Link
          className="btn primary"
          to="/tasks/create"
        >
          + Create Task
        </Link>

      </div>


      <section className="stats">

        <div className="stat">
          <span>Total Tasks</span>
          <strong>{total}</strong>
        </div>

        <div className="stat">
          <span>Todo</span>
          <strong>{todo}</strong>
        </div>

        <div className="stat">
          <span>In Progress</span>
          <strong>{progress}</strong>
        </div>

        <div className="stat">
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>

      </section>


      <section className="panel">

        <div className="panel-header">

          <h2>
            Recent Tasks
          </h2>

          <Link to="/tasks">
            View All
          </Link>

        </div>


        {tasks.length === 0 ? (

          <p className="muted">
            No tasks created yet.
          </p>

        ) : (

          <div className="mini-list">

            {tasks
              .slice(0, 5)
              .map(task => (

                <div
                  className="mini-task"
                  key={task._id}
                >

                  <div>

                    <strong>
                      {task.title}
                    </strong>

                    <small>
                      {task.status}
                    </small>

                  </div>

                  <span>
                    {task.priority}
                  </span>

                </div>

              ))}

          </div>

        )}

      </section>

    </main>

  );
}