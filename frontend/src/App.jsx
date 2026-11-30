import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Common pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";

// Student components
import StudentLayout from "./components/student/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import LearningModules from "./pages/student/LearningModules";
import Assignments from "./pages/student/Assignments";
import Quizzes from "./pages/student/Quizzes";
import AIAssistant from "./pages/student/AIAssistant";
import MyBatches from "./pages/student/MyBatches";
import Leaderboard from "./pages/student/Leaderboard";
import RaiseQuery from "./pages/student/RaiseQuery";
import Feedback from "./pages/student/Feedback";

// Faculty and Admin components
import FacilitatorDashboard from "./pages/FacilitatorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LANDING PAGE */}
        <Route path="/" element={<Landing />} />

        {/* LOGIN PAGE */}
        <Route path="/login" element={<Login />} />

        {/* STUDENT PORTAL */}
        <Route path="/student" element={<StudentLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="modules"
            element={<LearningModules />}
          />

          <Route
            path="assignments"
            element={<Assignments />}
          />

          <Route
            path="quizzes"
            element={<Quizzes />}
          />

          <Route
            path="assistant"
            element={<AIAssistant />}
          />

          <Route
            path="batches"
            element={<MyBatches />}
          />

          <Route
            path="leaderboard"
            element={<Leaderboard />}
          />

          <Route
            path="queries"
            element={<RaiseQuery />}
          />

          <Route
            path="feedback"
            element={<Feedback />}
          />

        </Route>

        {/* FACULTY PORTAL */}
        <Route
          path="/facilitator/dashboard"
          element={<FacilitatorDashboard />}
        />

        {/* ADMIN PORTAL */}
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        {/* INVALID URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}
