import {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import api from "../services/api";

const initialForm = {

  title: "",

  description: "",

  status: "Todo",

  priority: "Medium",

  category: "General",

  dueDate: ""

};


export default function TaskForm() {

  const [form, setForm] =
    useState(initialForm);

  const [error, setError] =
    useState("");

  const {
    id
  } = useParams();

  const navigate =
    useNavigate();


  useEffect(() => {

    if (!id) return;

    const fetchTask =
      async () => {

        try {

          const response =
            await api.get(
              `/tasks/${id}`
            );

          const task =
            response.data;

          setForm({

            title:
              task.title,

            description:
              task.description,

            status:
              task.status,

            priority:
              task.priority,

            category:
              task.category,

            dueDate:
              task.dueDate
                ? task.dueDate.slice(0, 10)
                : ""

          });

        } catch {

          navigate("/tasks");

        }

      };

    fetchTask();

  }, [id]);


  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setError("");

      try {

        if (id) {

          await api.put(
            `/tasks/${id}`,
            form
          );

        } else {

          await api.post(
            "/tasks",
            form
          );

        }

        navigate("/tasks");

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Failed to save task"
        );

      }

    };


  return (

    <main className="auth-page">

      <form
        className="form-card wide"
        onSubmit={handleSubmit}
      >

        <h1>
          {id
            ? "Edit Task"
            : "Create Task"}
        </h1>


        {error && (

          <div className="error">
            {error}
          </div>

        )}


        <label>
          Task Title
        </label>

        <input
          required
          value={form.title}
          onChange={(e) =>
            setForm({
              ...form,
              title: e.target.value
            })
          }
        />


        <label>
          Description
        </label>

        <textarea
          rows="5"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description:
                e.target.value
            })
          }
        />


        <div className="form-row">

          <div>

            <label>
              Status
            </label>

            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status:
                    e.target.value
                })
              }
            >

              <option>
                Todo
              </option>

              <option>
                In Progress
              </option>

              <option>
                Completed
              </option>

            </select>

          </div>


          <div>

            <label>
              Priority
            </label>

            <select
              value={form.priority}
              onChange={(e) =>
                setForm({
                  ...form,
                  priority:
                    e.target.value
                })
              }
            >

              <option>
                Low
              </option>

              <option>
                Medium
              </option>

              <option>
                High
              </option>

            </select>

          </div>

        </div>


        <div className="form-row">

          <div>

            <label>
              Category
            </label>

            <input
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category:
                    e.target.value
                })
              }
            />

          </div>


          <div>

            <label>
              Due Date
            </label>

            <input
              type="date"
              value={form.dueDate}
              onChange={(e) =>
                setForm({
                  ...form,
                  dueDate:
                    e.target.value
                })
              }
            />

          </div>

        </div>


        <div className="actions">

          <button
            type="button"
            className="btn secondary"
            onClick={() =>
              navigate("/tasks")
            }
          >
            Cancel
          </button>


          <button
            className="btn primary"
          >
            {id
              ? "Update Task"
              : "Create Task"}
          </button>

        </div>

      </form>

    </main>

  );
}