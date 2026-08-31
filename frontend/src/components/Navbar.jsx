import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  useAuth
} from "../context/AuthContext";

export default function Navbar() {

  const {
    user,
    logout
  } = useAuth();

  const navigate =
    useNavigate();


  const handleLogout = () => {

    logout();

    navigate("/login");

  };


  return (

    <nav className="navbar">

      <Link
        to="/dashboard"
        className="brand"
      >
        TaskFlow
      </Link>


      {user && (

        <div className="nav-links">

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/tasks">
            Tasks
          </Link>

          <span>
            {user.name}
          </span>

          <button
            className="btn danger small"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      )}

    </nav>

  );
}