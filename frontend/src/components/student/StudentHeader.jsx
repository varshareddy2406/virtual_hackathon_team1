import { GraduationCap, CalendarDays } from "lucide-react";

export default function StudentHeader() {
  const email =
    sessionStorage.getItem("email") || "student@example.com";

  const name = email.split("@")[0];

  const date = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <header className="student-header">
      <div>
        <h2>Student Workspace</h2>
        <p>Learn, practice and improve.</p>
      </div>

      <div className="student-header-right">
        <div className="student-date">
          <CalendarDays size={18} />
          <span>{date}</span>
        </div>

        <div className="student-profile">
          <div className="student-avatar">
            <GraduationCap size={23} />
          </div>

          <div>
            <strong>{name}</strong>
            <small>Student</small>
          </div>
        </div>
      </div>
    </header>
  );
}