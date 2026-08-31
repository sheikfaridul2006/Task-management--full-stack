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

export default function Login() {

  const {
    login
  } = useAuth();

  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");


  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setError("");

      try {

        await login(
          email,
          password
        );

        navigate("/dashboard");

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Login failed"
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
          Welcome Back
        </h1>

        <p className="muted">
          Login to manage your tasks.
        </p>


        {error && (

          <div className="error">
            {error}
          </div>

        )}


        <label>
          Email
        </label>

        <input
          type="email"
          required
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />


        <label>
          Password
        </label>

        <input
          type="password"
          required
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        <button
          className="btn primary full"
        >
          Login
        </button>


        <p className="center-text">

          Don't have an account?

          {" "}

          <Link to="/register">
            Register
          </Link>

        </p>

      </form>

    </main>

  );
}