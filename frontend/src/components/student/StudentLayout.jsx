import { Outlet } from "react-router-dom";
import StudentSidebar from "./StudentSidebar";
import StudentHeader from "./StudentHeader";
import "../../pages/student/Student.css";

export default function StudentLayout() {
  return (
    <div className="student-layout">
      <StudentSidebar />

      <main className="student-main">
        <StudentHeader />

        <div className="student-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}