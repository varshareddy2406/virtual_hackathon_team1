import { NavLink, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  ListChecks,
  Bot,
  Users,
  Trophy,
  MessageSquare,
  FileCheck,
  LogOut
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "dashboard", icon: LayoutDashboard },
  { name: "Learning Modules", path: "modules", icon: BookOpen },
  { name: "Assignments", path: "assignments", icon: ClipboardList },
  { name: "Quizzes", path: "quizzes", icon: ListChecks },
  { name: "AI Assistant", path: "assistant", icon: Bot },
  { name: "My Batches", path: "batches", icon: Users },
  { name: "Leaderboard", path: "leaderboard", icon: Trophy },
  { name: "Raise Query", path: "queries", icon: MessageSquare },
  { name: "My Feedback", path: "feedback", icon: FileCheck }
];

export default function StudentSidebar() {
  const navigate = useNavigate();

  function handleLogout() {
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("email");
    navigate("/login");
  }

  return (
    <aside className="student-sidebar">
      <div className="student-brand">
        <div className="student-brand-icon">
          <GraduationCap size={26} />
        </div>
        <div>
          <h3>DesignAssess AI</h3>
          <small>Student Portal</small>
        </div>
      </div>

      <p className="student-menu-label">WORKSPACE</p>

      <nav className="student-navigation">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={`/student/${path}`}
            className={({ isActive }) =>
              `student-nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="student-sidebar-bottom">
        <button
          className="student-logout"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}