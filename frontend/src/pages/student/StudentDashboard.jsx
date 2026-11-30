import { Link } from "react-router-dom";
import {
  BookOpen,
  ClipboardList,
  BarChart3,
  Trophy,
  Bot,
  ArrowRight,
  Clock,
  Sparkles
} from "lucide-react";

import {
  studentStats,
  learningProgress,
  upcomingAssignments
} from "../../data/studentMockData";

export default function StudentDashboard() {
  const email =
    sessionStorage.getItem("email") || "Student";

  const name = email.split("@")[0];

  const stats = [
    {
      title: "Modules Completed",
      value: `${studentStats.completedModules}/${studentStats.totalModules}`,
      icon: BookOpen,
      color: "purple"
    },
    {
      title: "Pending Assignments",
      value: studentStats.pendingAssignments,
      icon: ClipboardList,
      color: "orange"
    },
    {
      title: "Average Score",
      value: `${studentStats.averageScore}%`,
      icon: BarChart3,
      color: "teal"
    },
    {
      title: "Batch Ranking",
      value: `#${studentStats.batchRank}`,
      icon: Trophy,
      color: "blue"
    }
  ];

  return (
    <div className="student-dashboard">

      <section className="student-welcome">
        <div>
          <span className="student-welcome-tag">
            <Sparkles size={16} />
            YOUR LEARNING JOURNEY
          </span>

          <h1>Welcome back, {name}!</h1>

          <p>
            Keep learning, improve your design skills
            and achieve your goals.
          </p>

          <Link
            to="/student/modules"
            className="student-white-btn"
          >
            Continue Learning
            <ArrowRight size={18} />
          </Link>
        </div>

        <GraduationIllustration />
      </section>

      <div className="student-stats-grid">
        {stats.map(({ title, value, icon: Icon, color }) => (
          <article className="student-stat-card" key={title}>
            <div className={`student-stat-icon ${color}`}>
              <Icon size={24} />
            </div>

            <p>{title}</p>
            <h2>{value}</h2>
          </article>
        ))}
      </div>

      <div className="student-dashboard-grid">

        <section className="student-card">
          <div className="student-card-heading">
            <h3>Learning Progress</h3>
            <Link to="/student/modules">View all</Link>
          </div>

          {learningProgress.map((module) => (
            <div className="student-progress-item" key={module.id}>
              <div className="student-progress-label">
                <span>{module.title}</span>
                <strong>{module.progress}%</strong>
              </div>

              <div className="student-progress-track">
                <div
                  className="student-progress-fill"
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="student-card">
          <div className="student-card-heading">
            <h3>Upcoming Assignments</h3>
            <Link to="/student/assignments">View all</Link>
          </div>

          {upcomingAssignments.map((assignment) => (
            <div className="student-assignment-item" key={assignment.id}>
              <div className="student-assignment-icon">
                <ClipboardList size={22} />
              </div>

              <div className="student-assignment-info">
                <strong>{assignment.title}</strong>

                <p>
                  <Clock size={14} />
                  {assignment.deadline}
                </p>
              </div>

              <span className="student-pending">
                {assignment.status}
              </span>
            </div>
          ))}
        </section>
      </div>

      <section className="student-ai-banner">
        <div className="student-ai-icon">
          <Bot size={38} />
        </div>

        <div>
          <h3>Stuck on a concept?</h3>
          <p>
            Ask your AI learning assistant for explanations,
            summaries and personalized practice questions.
          </p>
        </div>

        <Link
          to="/student/assistant"
          className="student-primary-btn"
        >
          Ask AI Assistant
          <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
}

function GraduationIllustration() {
  return (
    <div className="student-welcome-art">
      <BookOpen size={110} strokeWidth={1.2} />
      <Sparkles size={35} />
    </div>
  );
}