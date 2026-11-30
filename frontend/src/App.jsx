
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate
} from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Feedback from "./pages/student/Feedback";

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

import "./App.css";

// Temporary placeholder
function DashboardPlaceholder({ role }) {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1>{role} Dashboard</h1>

      <p style={{ marginTop: "15px" }}>
        Welcome to DesignAssess AI.
      </p>

      <p style={{ margin: "20px" }}>
        Dashboard development coming next.
      </p>

      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </div>
  );
}

// Temporary student page
function StudentPagePlaceholder({ title }) {
  return (
    <div className="student-card">
      <h1>{title}</h1>

      <p style={{ marginTop: "15px", color: "#64748b" }}>
        This module is currently under development.
      </p>

      <Link
        to="/student/dashboard"
        className="student-primary-btn"
        style={{ marginTop: "20px" }}
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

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

          {/* LIVE GEMINI AI ASSISTANT */}
          <Route
            path="assistant"
            element={<AIAssistant />}
          />

          <Route path="batches" element={<MyBatches />} />

          <Route path="leaderboard" element={<Leaderboard />} />

          <Route path="queries" element={<RaiseQuery />} />

         
          <Route path="feedback" element={<Feedback />} />

        </Route>
        {/* TEACHER PORTAL - TEAMMATE */}
        <Route
          path="/facilitator/dashboard"
          element={<DashboardPlaceholder role="Teacher" />}
        />

        {/* ADMIN PORTAL - TEAMMATE */}
        <Route
          path="/admin/dashboard"
          element={<DashboardPlaceholder role="Admin" />}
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
