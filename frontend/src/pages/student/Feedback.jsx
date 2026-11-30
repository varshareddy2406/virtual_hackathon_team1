
import { useState } from "react";

import {
  MessageSquare,
  CheckCircle2,
  Clock,
  Award,
  TrendingUp,
  Sparkles,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Target
} from "lucide-react";

import "./Student.css";

// Sample data until backend integration

const feedbackData = [
  {
    id: 1,
    title: "Visual Hierarchy Exercise",
    category: "Design Principles",
    date: "November 20, 2026",
    status: "Approved",
    score: 86,
    total: 100,

    criteria: [
      {
        name: "Visual Hierarchy",
        score: 23,
        total: 25
      },
      {
        name: "Navigation and Usability",
        score: 22,
        total: 25
      },
      {
        name: "Accessibility",
        score: 19,
        total: 25
      },
      {
        name: "Design Consistency",
        score: 22,
        total: 25
      }
    ],

    strengths: [
      "Clear visual hierarchy and structured layout.",
      "Consistent typography and design components.",
      "Well-organized navigation elements."
    ],

    weaknesses: [
      "Some text elements have insufficient contrast.",
      "Spacing between components can be improved."
    ],

    recommendations: [
      "Follow WCAG accessibility guidelines.",
      "Use a consistent spacing system.",
      "Improve color contrast for secondary text."
    ],

    teacherFeedback:
      "Excellent layout and hierarchy. Improve text contrast and spacing. Keep practicing accessibility principles."
  },

  {
    id: 2,
    title: "Landing Page Design",
    category: "Practical Skills",
    date: "November 25, 2026",
    status: "Under Review"
  }
];

export default function Feedback() {

  const [filter, setFilter] = useState("All");

  const [expanded, setExpanded] = useState(null);

  const approved = feedbackData.filter(
    item => item.status === "Approved"
  );

  const pending = feedbackData.filter(
    item => item.status === "Under Review"
  );

  const average = approved.length
    ? Math.round(
        approved.reduce(
          (sum, item) =>
            sum + (item.score / item.total) * 100,
          0
        ) / approved.length
      )
    : 0;

  const filtered = feedbackData.filter(
    item =>
      filter === "All" || item.status === filter
  );

  function toggleFeedback(id) {
    setExpanded(previous =>
      previous === id ? null : id
    );
  }

  return (

    <div className="sf-page">

      {/* PAGE HEADING */}

      <div className="sa-heading">

        <div>

          <h1>My Feedback</h1>

          <p>
            Review your evaluation results and improve
            your UI/UX design skills.
          </p>

        </div>

      </div>

      {/* AI BANNER */}

      <div className="sa-ai-banner">

        <Sparkles size={24} />

        <div>

          <strong>
            Personalized AI Feedback
          </strong>

          <p>
            Understand your strengths, identify areas
            for improvement and receive actionable
            design recommendations.
          </p>

        </div>

      </div>

      <div className="sa-demo">
        Sample feedback for demonstration.
        Live results require backend integration.
      </div>

      {/* STATISTICS */}

      <div className="sa-stats">

        {[

          [
            "Total Submissions",
            feedbackData.length,
            MessageSquare
          ],

          [
            "Approved Feedback",
            approved.length,
            CheckCircle2
          ],

          [
            "Pending Review",
            pending.length,
            Clock
          ],

          [
            "Average Score",
            `${average}%`,
            Award
          ]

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

      {/* FILTERS */}

      <div className="sa-filters">

        {["All", "Approved", "Under Review"].map(
          item => (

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

          )
        )}

      </div>

      {/* FEEDBACK CARDS */}

      <div className="sf-list">

        {filtered.map(item => (

          <article
            className="sf-card"
            key={item.id}
          >

            <div className="sf-card-header">

              <div className="sf-card-title">

                <div className="sa-icon">

                  <MessageSquare size={24} />

                </div>

                <div>

                  <small>{item.category}</small>

                  <h3>{item.title}</h3>

                  <p>Submitted: {item.date}</p>

                </div>

              </div>

              <span
                className={
                  item.status === "Approved"
                    ? "sf-approved"
                    : "sf-pending"
                }
              >

                {item.status === "Approved"
                  ? <CheckCircle2 size={16} />
                  : <Clock size={16} />
                }

                {item.status}

              </span>

            </div>

            {/* APPROVED FEEDBACK */}

            {item.status === "Approved" ? (

              <>

                <div className="sf-score-box">

                  <Award size={32} />

                  <div>

                    <small>Final Approved Score</small>

                    <h2>
                      {item.score}/{item.total}
                    </h2>

                  </div>

                  <strong>

                    {Math.round(
                      (item.score / item.total) * 100
                    )}%

                  </strong>

                </div>

                <button

                  className="sf-expand"

                  aria-expanded={expanded === item.id}

                  onClick={() =>
                    toggleFeedback(item.id)
                  }

                >

                  {expanded === item.id

                    ? "Hide Detailed Feedback"

                    : "View Detailed Feedback"

                  }

                  {expanded === item.id

                    ? <ChevronUp size={20} />

                    : <ChevronDown size={20} />

                  }

                </button>

                {expanded === item.id && (

                  <div className="sf-details">

                    {/* CRITERION SCORES */}

                    <h3>

                      <Target size={20} />

                      Criterion-wise Evaluation

                    </h3>

                    <div className="sf-criteria">

                      {item.criteria.map(criterion => (

                        <div

                          className="sf-criterion"

                          key={criterion.name}

                        >

                          <div className="sf-criterion-top">

                            <span>
                              {criterion.name}
                            </span>

                            <strong>

                              {criterion.score}/
                              {criterion.total}

                            </strong>

                          </div>

                          <div

                            className="sf-progress"

                            role="progressbar"

                            aria-label={criterion.name}

                            aria-valuemin={0}

                            aria-valuemax={criterion.total}

                            aria-valuenow={criterion.score}

                          >

                            <div

                              style={{

                                width:
                                  `${criterion.score /
                                  criterion.total * 100}%`

                              }}

                            />

                          </div>

                        </div>

                      ))}

                    </div>

                    {/* STRENGTHS */}

                    <div className="sf-feedback-box strengths">

                      <h3>

                        <CheckCircle2 size={20} />

                        Your Strengths

                      </h3>

                      <ul>

                        {item.strengths.map(text => (

                          <li key={text}>{text}</li>

                        ))}

                      </ul>

                    </div>

                    {/* WEAKNESSES */}

                    <div className="sf-feedback-box weaknesses">

                      <h3>

                        <AlertCircle size={20} />

                        Areas for Improvement

                      </h3>

                      <ul>

                        {item.weaknesses.map(text => (

                          <li key={text}>{text}</li>

                        ))}

                      </ul>

                    </div>

                    {/* AI RECOMMENDATIONS */}

                    <div className="sf-feedback-box recommendations">

                      <h3>

                        <Sparkles size={20} />

                        AI Recommendations

                      </h3>

                      <ul>

                        {item.recommendations.map(text => (

                          <li key={text}>{text}</li>

                        ))}

                      </ul>

                    </div>

                    {/* TEACHER FEEDBACK */}

                    <div className="sf-feedback-box teacher">

                      <h3>

                        <MessageSquare size={20} />

                        Facilitator Feedback

                      </h3>

                      <p>{item.teacherFeedback}</p>

                      <div className="sf-verified">

                        <CheckCircle2 size={16} />

                        Verified by Facilitator

                      </div>

                    </div>

                  </div>

                )}

              </>

            ) : (

              <div className="sf-review-box">

                <Clock size={30} />

                <div>

                  <h3>Pending Facilitator Approval</h3>

                  <p>

                    Your evaluation results will be
                    available after your facilitator
                    reviews and approves them.

                  </p>

                </div>

              </div>

            )}

          </article>

        ))}

        {filtered.length === 0 && (

          <div className="sa-empty">

            No feedback available.

          </div>

        )}

      </div>

      {/* LEARNING TIP */}

      <div className="sf-learning-tip">

        <TrendingUp size={28} />

        <div>

          <h3>Keep Improving!</h3>

          <p>

            Review your feedback regularly and apply
            the recommendations to your next design
            assignment.

          </p>

        </div>

      </div>

    </div>

  );
}
