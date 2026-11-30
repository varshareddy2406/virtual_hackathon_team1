
import { useState } from "react";

import {
  Users,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Clock,
  CheckCircle2,
  User
} from "lucide-react";

import "./Student.css";

const batches = [
  {
    id: 1,
    name: "UI/UX Design Fundamentals",
    code: "UIUX-2026-A",
    facilitator: "Design Facilitator",
    students: 30,
    startDate: "November 1, 2026",
    endDate: "December 30, 2026",
    schedule: "Monday - Friday",
    completed: 8,
    modules: 12,
    status: "Active"
  },
  {
    id: 2,
    name: "Advanced Design Principles",
    code: "UIUX-2026-B",
    facilitator: "Design Mentor",
    students: 25,
    startDate: "December 1, 2026",
    endDate: "January 15, 2027",
    schedule: "Monday - Thursday",
    completed: 0,
    modules: 10,
    status: "Upcoming"
  },
  {
    id: 3,
    name: "Introduction to Figma",
    code: "FIGMA-2026-A",
    facilitator: "Design Facilitator",
    students: 28,
    startDate: "October 1, 2026",
    endDate: "October 30, 2026",
    schedule: "Monday - Friday",
    completed: 6,
    modules: 6,
    status: "Completed"
  }
];

export default function MyBatches() {

  const [filter, setFilter] = useState("All");

  const filtered = batches.filter(
    batch => filter === "All" || batch.status === filter
  );

  return (
    <div className="sa-page">

      <div className="sa-heading">
        <div>
          <h1>My Batches</h1>
          <p>
            View your enrolled batches, facilitators
            and learning progress.
          </p>
        </div>
      </div>

      <div className="sa-demo">
        Sample batch information. Live enrollment
        requires backend integration.
      </div>

      <div className="sa-stats">

        {[
          ["Total Batches", batches.length, Users],
          ["Active", batches.filter(
            b => b.status === "Active"
          ).length, BookOpen],
          ["Upcoming", batches.filter(
            b => b.status === "Upcoming"
          ).length, Clock],
          ["Completed", batches.filter(
            b => b.status === "Completed"
          ).length, GraduationCap]
        ].map(([label, value, Icon]) => (

          <div className="sa-stat" key={label}>

            <div className="sa-icon">
              <Icon size={24} />
            </div>

            <p>{label}</p>
            <h2>{value}</h2>

          </div>

        ))}

      </div>

      <div className="sa-filters">

        {["All", "Active", "Upcoming", "Completed"]
          .map(item => (

            <button
              key={item}
              className={
                filter === item
                  ? "sa-filter active"
                  : "sa-filter"
              }
              onClick={() => setFilter(item)}
            >
              {item}
            </button>

          ))}

      </div>

      <div className="sa-grid">

        {filtered.map(batch => {

          const progress = Math.round(
            batch.completed / batch.modules * 100
          );

          return (

            <article className="sa-card" key={batch.id}>

              <div className="sa-card-top">

                <div className="sa-icon">
                  <GraduationCap size={26} />
                </div>

                <span className={
                  `sb-status ${batch.status.toLowerCase()}`
                }>
                  {batch.status}
                </span>

              </div>

              <small>{batch.code}</small>

              <h3>{batch.name}</h3>

              <div className="sb-info">

                <div>
                  <User size={17} />
                  {batch.facilitator}
                </div>

                <div>
                  <Users size={17} />
                  {batch.students} Students
                </div>

                <div>
                  <CalendarDays size={17} />
                  {batch.startDate} - {batch.endDate}
                </div>

                <div>
                  <Clock size={17} />
                  {batch.schedule}
                </div>

              </div>

              <div className="sb-progress-section">

                <div className="sb-progress-heading">
                  <strong>Learning Progress</strong>
                  <span>{progress}%</span>
                </div>

                <div className="sb-progress">
                  <div style={{ width: `${progress}%` }} />
                </div>

                <small>
                  {batch.completed} of {batch.modules}
                  {" "}modules completed
                </small>

              </div>

              {batch.status === "Completed" && (

                <div className="sa-ai-completed">
                  <CheckCircle2 size={17} />
                  Batch successfully completed
                </div>

              )}

            </article>

          );

        })}

      </div>

      {filtered.length === 0 && (
        <div className="sa-empty">
          No batches found.
        </div>
      )}

    </div>
  );
}
