
import { useState } from "react";

import {
  MessageCircle,
  Send,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Plus
} from "lucide-react";

import "./Student.css";

const initialQueries = [
  {
    id: 1,
    subject: "Clarification on assignment rubric",
    category: "Assignment",
    priority: "Medium",
    description:
      "Can you explain the accessibility evaluation criteria?",
    date: "November 28, 2026",
    status: "Resolved",
    response:
      "Please focus on color contrast, readable typography and accessible navigation."
  },
  {
    id: 2,
    subject: "Figma submission doubt",
    category: "Technical Issue",
    priority: "High",
    description:
      "Can I submit my assignment using a Figma design URL?",
    date: "November 29, 2026",
    status: "Open",
    response: ""
  }
];

const emptyForm = {
  subject: "",
  category: "",
  priority: "Medium",
  description: ""
};

export default function RaiseQuery() {

  const [queries, setQueries] = useState(initialQueries);

  const [form, setForm] = useState(emptyForm);

  const [filter, setFilter] = useState("All");

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  function handleChange(e) {

    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setMessage("");
  }

  function handleSubmit(e) {

    e.preventDefault();

    if (
      !form.subject.trim() ||
      !form.category ||
      !form.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const newQuery = {
      id: Date.now(),
      subject: form.subject.trim(),
      category: form.category,
      priority: form.priority,
      description: form.description.trim(),

      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }),

      status: "Open",
      response: ""
    };

    setQueries(previous => [
      newQuery,
      ...previous
    ]);

    setForm(emptyForm);
    setError("");
    setFilter("All");

    setMessage(
      "Query added successfully in demo mode."
    );
  }

  const filtered = queries.filter(
    query =>
      filter === "All" || query.status === filter
  );

  return (

    <div className="sa-page">

      {/* PAGE HEADING */}

      <div className="sa-heading">

        <div>

          <h1>Raise Query</h1>

          <p>
            Ask questions, clarify doubts and
            track facilitator responses.
          </p>

        </div>

      </div>

      <div className="sa-demo">
        Prototype mode. Queries are stored temporarily
        in this browser session's React state.
        Live facilitator communication requires
        backend integration.
      </div>

      {/* STATISTICS */}

      <div className="sa-stats">

        {[

          [
            "Total Queries",
            queries.length,
            MessageCircle
          ],

          [
            "Open Queries",
            queries.filter(
              q => q.status === "Open"
            ).length,
            AlertCircle
          ],

          [
            "In Progress",
            queries.filter(
              q => q.status === "In Progress"
            ).length,
            Clock
          ],

          [
            "Resolved",
            queries.filter(
              q => q.status === "Resolved"
            ).length,
            CheckCircle2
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

      {/* SUCCESS MESSAGE */}

      {message && (

        <div className="sa-success" role="status">

          <CheckCircle2 size={20} />

          {message}

        </div>

      )}

      {/* QUERY FORM */}

      <section className="sq-form-card">

        <h2>

          <Plus size={23} />

          Raise a New Query

        </h2>

        <p>
          Describe your concern clearly so your
          facilitator can assist you.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="sq-field">

            <label htmlFor="query-subject">
              Subject *
            </label>

            <input
              id="query-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter query subject"
              maxLength={150}
              required
            />

          </div>

          <div className="sq-form-row">

            <div className="sq-field">

              <label htmlFor="query-category">
                Category *
              </label>

              <select
                id="query-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Category
                </option>

                <option>Assignment</option>
                <option>Learning Module</option>
                <option>Quiz</option>
                <option>AI Evaluation</option>
                <option>Technical Issue</option>
                <option>Feedback</option>
                <option>Other</option>

              </select>

            </div>

            <div className="sq-field">

              <label htmlFor="query-priority">
                Priority
              </label>

              <select
                id="query-priority"
                name="priority"
                value={form.priority}
                onChange={handleChange}
              >

                <option>Low</option>
                <option>Medium</option>
                <option>High</option>

              </select>

            </div>

          </div>

          <div className="sq-field">

            <label htmlFor="query-description">
              Description *
            </label>

            <textarea
              id="query-description"
              name="description"
              rows={5}
              value={form.description}
              onChange={handleChange}
              placeholder="Explain your question or issue..."
              maxLength={2000}
              required
            />

            <small>
              {form.description.length}/2000 characters
            </small>

          </div>

          {error && (

            <div className="sa-error" role="alert">

              <AlertCircle size={18} />

              {error}

            </div>

          )}

          <button
            type="submit"
            className="sq-submit"
          >

            <Send size={18} />

            Submit Query

          </button>

        </form>

      </section>

      {/* QUERY HISTORY */}

      <h2 className="sq-heading">

        <MessageSquare size={24} />

        My Queries

      </h2>

      <div className="sa-filters">

        {[
          "All",
          "Open",
          "In Progress",
          "Resolved"
        ].map(item => (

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

      <div className="sq-list">

        {filtered.map(query => (

          <article
            className="sq-card"
            key={query.id}
          >

            <div className="sq-card-header">

              <div>

                <small>{query.category}</small>

                <h3>{query.subject}</h3>

                <p>Raised on: {query.date}</p>

              </div>

              <span className={
                `sq-status ${
                  query.status
                    .toLowerCase()
                    .replaceAll(" ", "-")
                }`
              }>

                {query.status}

              </span>

            </div>

            <span className={
              `sq-priority ${query.priority.toLowerCase()}`
            }>

              {query.priority} Priority

            </span>

            <p className="sq-description">

              {query.description}

            </p>

            {query.response ? (

              <div className="sq-response">

                <h4>

                  <MessageCircle size={18} />

                  Facilitator Response

                </h4>

                <p>{query.response}</p>

              </div>

            ) : (

              <div className="sq-waiting">

                <Clock size={17} />

                Awaiting facilitator response

              </div>

            )}

          </article>

        ))}

        {filtered.length === 0 && (

          <div className="sa-empty">

            No queries found.

          </div>

        )}

      </div>

    </div>

  );
}
