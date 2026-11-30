
import { useState } from "react";

import {
  Trophy,
  Medal,
  Award,
  Users,
  TrendingUp,
  Star,
  Search
} from "lucide-react";

import "./Student.css";

// Sample leaderboard data

const students = [
  { id: 1, name: "Student A", batch: "UIUX-2026-A", score: 98, completed: 10 },
  { id: 2, name: "Student B", batch: "UIUX-2026-A", score: 95, completed: 10 },
  { id: 3, name: "Student C", batch: "UIUX-2026-B", score: 92, completed: 9 },
  { id: 4, name: "Student D", batch: "UIUX-2026-A", score: 89, completed: 9 },
  { id: 5, name: "You", batch: "UIUX-2026-A", score: 86, completed: 8 },
  { id: 6, name: "Student E", batch: "UIUX-2026-B", score: 84, completed: 8 },
  { id: 7, name: "Student F", batch: "UIUX-2026-A", score: 81, completed: 7 },
  { id: 8, name: "Student G", batch: "UIUX-2026-B", score: 78, completed: 7 }
];

export default function Leaderboard() {

  const [batch, setBatch] = useState("All Batches");
  const [search, setSearch] = useState("");

  const ranked = students
    .filter(student =>
      batch === "All Batches" || student.batch === batch
    )
    .sort((a, b) => b.score - a.score)
    .map((student, index) => ({
      ...student,
      rank: index + 1
    }));

  const currentStudent = ranked.find(
    student => student.name === "You"
  );

  const filtered = ranked.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  const topThree = ranked.slice(0, 3);

  return (

    <div className="sa-page">

      <div className="sa-heading">
        <div>
          <h1>Leaderboard</h1>
          <p>
            Track your performance and celebrate
            learning achievements.
          </p>
        </div>
      </div>

      <div className="sa-demo">
        Sample leaderboard data. Actual rankings
        will use facilitator-approved scores.
      </div>

      <div className="sa-stats">

        {[
          ["Your Rank", currentStudent ? `#${currentStudent.rank}` : "N/A", Trophy],
          ["Your Score", currentStudent ? `${currentStudent.score}%` : "N/A", Award],
          ["Participants", ranked.length, Users],
          ["Top Score", ranked.length ? `${ranked[0].score}%` : "N/A", TrendingUp]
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

      {/* TOP PERFORMERS */}

      <h2 className="sl-heading">
        <Trophy size={24} />
        Top Performers
      </h2>

      <div className="sl-podium">

        {topThree.map(student => (

          <div
            key={student.id}
            className={`sl-winner rank-${student.rank}`}
          >

            <div className="sl-medal">

              {student.rank === 1
                ? <Trophy size={36} />
                : <Medal size={36} />
              }

            </div>

            <span>Rank #{student.rank}</span>

            <h3>{student.name}</h3>

            <p>{student.batch}</p>

            <h2>{student.score}%</h2>

            <small>
              {student.completed} assignments completed
            </small>

          </div>

        ))}

      </div>

      {/* FILTER AND SEARCH */}

      <div className="sl-controls">

        <div className="sa-search">

          <Search size={20} />

          <input
            placeholder="Search students..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

        </div>

        <select
          value={batch}
          aria-label="Filter by batch"
          onChange={e => setBatch(e.target.value)}
        >

          <option>All Batches</option>
          <option>UIUX-2026-A</option>
          <option>UIUX-2026-B</option>

        </select>

      </div>

      {/* RANKING TABLE */}

      <div className="sl-table-wrapper">

        <table className="sl-table">

          <thead>
            <tr>
              <th>Rank</th>
              <th>Student</th>
              <th>Batch</th>
              <th>Assignments</th>
              <th>Approved Score</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map(student => (

              <tr
                key={student.id}
                className={
                  student.name === "You" ? "sl-current" : ""
                }
              >

                <td>

                  <strong>#{student.rank}</strong>

                </td>

                <td>

                  <div className="sl-student">

                    <div className="sl-avatar">
                      {student.name.charAt(0)}
                    </div>

                    <strong>{student.name}</strong>

                    {student.name === "You" && (
                      <Star size={16} />
                    )}

                  </div>

                </td>

                <td>{student.batch}</td>

                <td>{student.completed}</td>

                <td>

                  <span className="sl-score">
                    {student.score}%
                  </span>

                </td>

              </tr>

            ))}

            {filtered.length === 0 && (

              <tr>
                <td colSpan={5}>
                  No students found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

      <div className="sf-learning-tip">

        <TrendingUp size={28} />

        <div>

          <h3>Keep Learning and Growing!</h3>

          <p>
            Complete assignments, apply feedback
            and improve your design skills.
          </p>

        </div>

      </div>

    </div>

  );
}
