import {
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import Navbar
  from "./components/Navbar";

import ProtectedRoute
  from "./components/ProtectedRoute";

import Login
  from "./pages/Login";

import Register
  from "./pages/Register";

import Dashboard
  from "./pages/Dashboard";

import Tasks
  from "./pages/Tasks";

import TaskForm
  from "./pages/TaskForm";


function App() {

  return (

    <>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
            />
          }
        />


        <Route
          path="/login"
          element={<Login />}
        />


        <Route
          path="/register"
          element={<Register />}
        />


        <Route
          path="/dashboard"
          element={

            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>

          }
        />


        <Route
          path="/tasks"
          element={

            <ProtectedRoute>

              <Tasks />

            </ProtectedRoute>

          }
        />


        <Route
          path="/tasks/create"
          element={

            <ProtectedRoute>

              <TaskForm />

            </ProtectedRoute>

          }
        />


        <Route
          path="/tasks/:id/edit"
          element={

            <ProtectedRoute>

              <TaskForm />

            </ProtectedRoute>

          }
        />


        <Route
          path="*"
          element={
            <Navigate
              to="/dashboard"
            />
          }
        />

      </Routes>

    </>

  );
}

export default App;