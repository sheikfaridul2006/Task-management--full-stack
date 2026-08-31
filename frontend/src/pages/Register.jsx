import {
  useState
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  useAuth
} from "../context/AuthContext";

export default function Register() {

  const {
    register
  } = useAuth();

  const navigate =
    useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: ""
    });

  const [error, setError] =
    useState("");


  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setError("");

      try {

        await register(
          form.name,
          form.email,
          form.password
        );

        navigate("/dashboard");

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Registration failed"
        );

      }

    };


  return (

    <main className="auth-page">

      <form
        className="form-card"
        onSubmit={handleSubmit}
      >

        <h1>
          Create Account
        </h1>

        <p className="muted">
          Start managing your tasks.
        </p>


        {error && (

          <div className="error">
            {error}
          </div>

        )}


        <label>
          Name
        </label>

        <input
          required
          value={form.name}
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value
            })
          }
        />


        <label>
          Email
        </label>

        <input
          type="email"
          required
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value
            })
          }
        />


        <label>
          Password
        </label>

        <input
          type="password"
          required
          minLength="6"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value
            })
          }
        />


        <button
          className="btn primary full"
        >
          Register
        </button>


        <p className="center-text">

          Already have an account?

          {" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </form>

    </main>

  );
}