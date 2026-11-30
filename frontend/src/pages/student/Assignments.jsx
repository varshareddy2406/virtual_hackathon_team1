
import { useState, useRef } from "react";

import {
  ClipboardList,
  CalendarDays,
  UploadCloud,
  FileText,
  CheckCircle2,
  Clock,
  Search,
  X,
  ArrowRight,
  AlertCircle,
  Loader2,
  Sparkles,
  Link2
} from "lucide-react";

import "./Student.css";

const API_URL =
  "http://127.0.0.1:8000/api/ai/evaluate";

const FIGMA_API_URL =
  "http://127.0.0.1:8000/api/ai/evaluate-figma";

const initialAssignments = [
  {
    id: 1,
    title: "Mobile Banking UI Design",
    category: "UI/UX Design",
    description:
      "Design a user-friendly mobile banking interface.",
    deadline: "December 3, 2026",
    status: "Pending",
    instructions:
      "Create a mobile banking interface with clear navigation, accessible colors and consistent components."
  },
  {
    id: 2,
    title: "E-Commerce Website Redesign",
    category: "Design Principles",
    description:
      "Redesign an e-commerce website to improve usability.",
    deadline: "December 5, 2026",
    status: "Pending",
    instructions:
      "Design a product listing page and a checkout flow with improved visual hierarchy."
  },
  {
    id: 3,
    title: "Accessibility Design Assessment",
    category: "Accessibility",
    description:
      "Create an inclusive and accessible user interface.",
    deadline: "December 8, 2026",
    status: "Pending",
    instructions:
      "Demonstrate readable typography, sufficient contrast and accessible navigation."
  },
  {
    id: 4,
    title: "Landing Page Design",
    category: "Practical Skills",
    description: "Create a responsive landing page.",
    deadline: "November 25, 2026",
    status: "Under Review",
    fileName: "landing-design.pdf"
  },
  {
    id: 5,
    title: "Visual Hierarchy Exercise",
    category: "Design Principles",
    description:
      "Apply visual hierarchy to a dashboard design.",
    deadline: "November 20, 2026",
    status: "Evaluated",
    approved: true,
    score: 86,
    feedback:
      "Excellent layout and hierarchy. Improve text contrast and spacing."
  }
];

// Sample rubric until teacher backend integration

const rubric = [
  {
    criterion: "Visual Hierarchy",
    max_marks: 25
  },
  {
    criterion: "Navigation and Usability",
    max_marks: 25
  },
  {
    criterion: "Accessibility",
    max_marks: 25
  },
  {
    criterion: "Design Consistency",
    max_marks: 25
  }
];

export default function Assignments() {

  const [assignments, setAssignments] =
    useState(initialAssignments);

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [evaluating, setEvaluating] = useState(false);

  // Figma submission states

  const [submissionType, setSubmissionType] =
    useState("image");

  const [figmaUrl, setFigmaUrl] = useState("");

  const submittingRef = useRef(false);

  const filters = [
    "All",
    "Pending",
    "Submitted",
    "Under Review",
    "Evaluated"
  ];

  const filteredAssignments = assignments.filter(
    (item) => {

      const matchesFilter =
        filter === "All" || item.status === filter;

      const matchesSearch =
        item.title.toLowerCase().includes(
          search.toLowerCase()
        );

      return matchesFilter && matchesSearch;
    }
  );

  // OPEN ASSIGNMENT

  function openAssignment(assignment) {
    setSelected(assignment);
    setFile(null);
    setError("");
    setMessage("");
    setFigmaUrl("");
    setSubmissionType("image");
  }

  // CLOSE ASSIGNMENT

  function closeAssignment() {

    if (submittingRef.current) return;

    setSelected(null);
    setFile(null);
    setFigmaUrl("");
    setError("");
    setSubmissionType("image");
  }

  // CHANGE SUBMISSION TYPE

  function changeSubmissionType(type) {

    if (submittingRef.current) return;

    setSubmissionType(type);
    setError("");
    setFile(null);
    setFigmaUrl("");
  }

  // IMAGE FILE VALIDATION

  function handleFile(e) {

    const uploadedFile = e.target.files[0];

    setError("");
    setFile(null);

    if (!uploadedFile) return;

    const allowedTypes = [
      "image/png",
      "image/jpeg"
    ];

    if (!allowedTypes.includes(uploadedFile.type)) {

      setError("Please select a PNG or JPG image.");

      e.target.value = "";

      return;
    }

    if (uploadedFile.size > 10 * 1024 * 1024) {

      setError("File size must not exceed 10 MB.");

      e.target.value = "";

      return;
    }

    setFile(uploadedFile);
  }

  // FIGMA URL VALIDATION

  function validateFigmaUrl(value) {

    try {

      const url = new URL(value.trim());

      const validHost = [
        "figma.com",
        "www.figma.com"
      ].includes(url.hostname);

      const validPath =
        /^\/(design|file|proto)\/[a-zA-Z0-9]+(?:\/|$)/
          .test(url.pathname);

      const nodeId =
        url.searchParams.get("node-id");

      const validNode =
        nodeId && /^\d+[-:]\d+$/.test(nodeId);

      return (
        url.protocol === "https:" &&
        validHost &&
        validPath &&
        validNode &&
        !url.username &&
        !url.password &&
        !url.port
      );

    } catch {

      return false;

    }
  }

  // =====================================
  // LIVE GEMINI ASSIGNMENT EVALUATION
  // IMAGE + FIGMA URL
  // =====================================

  async function handleSubmit() {

    if (
      !selected ||
      selected.status !== "Pending" ||
      submittingRef.current
    ) {
      return;
    }

    // Validate image submission

    if (submissionType === "image" && !file) {

      setError("Please select a design image.");

      return;
    }

    // Validate Figma submission

    if (submissionType === "figma") {

      if (!figmaUrl.trim()) {

        setError("Please enter your Figma design URL.");

        return;
      }

      if (!validateFigmaUrl(figmaUrl)) {

        setError(
          "Enter a valid Figma frame URL. " +
          "Select a frame in Figma and use Copy link to selection."
        );

        return;
      }
    }

    submittingRef.current = true;

    setEvaluating(true);
    setError("");
    setMessage("");

    try {

      let response;

      // =====================================
      // FIGMA URL EVALUATION
      // =====================================

      if (submissionType === "figma") {

        response = await fetch(FIGMA_API_URL, {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            figma_url: figmaUrl.trim(),

            assignment_title: selected.title,

            assignment_description:
              selected.instructions ||
              selected.description,

            rubric: rubric

          })

        });

      }

      // =====================================
      // IMAGE EVALUATION
      // =====================================

      else {

        const formData = new FormData();

        formData.append("file", file);

        formData.append(
          "assignment_title",
          selected.title
        );

        formData.append(
          "assignment_description",
          selected.instructions ||
          selected.description
        );

        formData.append(
          "rubric",
          JSON.stringify(rubric)
        );

        response = await fetch(API_URL, {

          method: "POST",

          body: formData

        });

      }

      const data = await response.json();

      if (!response.ok || !data.success) {

        throw new Error(

          typeof data.detail === "string"

            ? data.detail

            : "AI evaluation failed."

        );
      }

      // Store preliminary evaluation locally.
      // Do not display unapproved marks to students.

      setAssignments((previous) =>

        previous.map((item) =>

          item.id === selected.id

            ? {

                ...item,

                status: "Under Review",

                submissionType: submissionType,

                fileName:
                  submissionType === "figma"
                    ? "Figma Design"
                    : file.name,

                figmaUrl:
                  submissionType === "figma"
                    ? figmaUrl.trim()
                    : null,

                approved: false,

                aiEvaluationCompleted: true,

                aiEvaluation: data

              }

            : item

        )

      );

      setMessage(

        "AI evaluation completed successfully! " +

        "Your assignment is pending facilitator approval."

      );

      setSelected(null);
      setFile(null);
      setFigmaUrl("");
      setSubmissionType("image");
      setFilter("All");

    } catch (err) {

      console.error("Evaluation error:", err);

      setError(

        err.message === "Failed to fetch"

          ? "Unable to connect to the AI service. Make sure FastAPI is running."

          : err.message ||
            "Evaluation failed. Please try again."

      );

    } finally {

      setEvaluating(false);

      submittingRef.current = false;

    }
  }

  return (

    <div className="sa-page">

      {/* PAGE HEADING */}

      <div className="sa-heading">

        <div>

          <h1>My Assignments</h1>

          <p>
            Complete assignments, submit your work
            and track evaluations.
          </p>

        </div>

      </div>

      {/* AI INFORMATION */}

      <div className="sa-ai-banner">

        <Sparkles size={22} />

        <div>

          <strong>
            AI-Powered Assignment Evaluation
          </strong>

          <p>
            Gemini analyzes your UI/UX designs using
            evaluation rubrics. Submit a design image
            or Figma URL. Final marks require
            facilitator approval.
          </p>

        </div>

      </div>

      <div className="sa-demo">

        Live AI evaluation enabled. Image and Figma
        URL submissions are supported. Assignment data,
        rubrics and submission storage are currently
        in prototype mode.

      </div>

      {/* STATISTICS */}

      <div className="sa-stats">

        {[

          [
            "Total Assignments",
            assignments.length,
            ClipboardList
          ],

          [
            "Pending",
            assignments.filter(
              a => a.status === "Pending"
            ).length,
            Clock
          ],

          [
            "Submitted / Reviewing",
            assignments.filter(
              a => ["Submitted", "Under Review"]
                .includes(a.status)
            ).length,
            FileText
          ],

          [
            "Evaluated",
            assignments.filter(
              a => a.status === "Evaluated"
            ).length,
            CheckCircle2
          ]

        ].map(([label, value, Icon]) => (

          <div className="sa-stat" key={label}>

            <div className="sa-icon">

              <Icon size={23} />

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

      {/* SEARCH */}

      <div className="sa-search">

        <Search size={20} />

        <input
          placeholder="Search assignments..."
          aria-label="Search assignments"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* FILTERS */}

      <div className="sa-filters">

        {filters.map((item) => (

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

      {/* ASSIGNMENT CARDS */}

      <div className="sa-grid">

        {filteredAssignments.map((assignment) => (

          <article
            className="sa-card"
            key={assignment.id}
          >

            <div className="sa-card-top">

              <div className="sa-icon">

                <ClipboardList size={25} />

              </div>

              <span
                className={`sa-status ${
                  assignment.status
                    .toLowerCase()
                    .replaceAll(" ", "-")
                }`}
              >

                {assignment.status}

              </span>

            </div>

            <small>{assignment.category}</small>

            <h3>{assignment.title}</h3>

            <p>{assignment.description}</p>

            <div className="sa-deadline">

              <CalendarDays size={16} />

              Due: {assignment.deadline}

            </div>

            {/* SUBMISSION TYPE */}

            {assignment.submissionType && (

              <div className="sa-deadline">

                {assignment.submissionType === "figma"

                  ? <Link2 size={16} />

                  : <FileText size={16} />

                }

                Submitted via:{" "}

                {assignment.submissionType === "figma"

                  ? "Figma URL"

                  : "Image Upload"

                }

              </div>

            )}

            {assignment.aiEvaluationCompleted && (

              <div className="sa-ai-completed">

                <Sparkles size={16} />

                AI evaluation completed

              </div>

            )}

            {assignment.status === "Evaluated" &&
              assignment.approved && (

                <div className="sa-score">

                  <CheckCircle2 size={18} />

                  Approved Score: {assignment.score}/100

                </div>

              )}

            <button
              className="sa-action"
              onClick={() => openAssignment(assignment)}
            >

              {assignment.status === "Pending"

                ? "View & Submit"

                : assignment.status === "Evaluated" &&
                  assignment.approved

                ? "View Feedback"

                : "View Submission"}

              <ArrowRight size={17} />

            </button>

          </article>

        ))}

      </div>

      {filteredAssignments.length === 0 && (

        <div className="sa-empty">

          No assignments found.

        </div>

      )}

      {/* ASSIGNMENT MODAL */}

      {selected && (

        <div className="sa-overlay">

          <section
            className="sa-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="assignment-title"
          >

            <div className="sa-modal-header">

              <h2 id="assignment-title">

                {selected.title}

              </h2>

              <button
                className="sa-close"
                aria-label="Close assignment"
                onClick={closeAssignment}
                disabled={evaluating}
              >

                <X size={24} />

              </button>

            </div>

            <p>{selected.description}</p>

            <div className="sa-deadline">

              <CalendarDays size={17} />

              Due: {selected.deadline}

            </div>

            {/* PENDING ASSIGNMENT */}

            {selected.status === "Pending" && (

              <>

                <h3>Assignment Instructions</h3>

                <p>{selected.instructions}</p>

                <h3>Evaluation Rubric</h3>

                <div className="sa-rubric">

                  {rubric.map((item) => (

                    <div key={item.criterion}>

                      <span>{item.criterion}</span>

                      <strong>

                        {item.max_marks} marks

                      </strong>

                    </div>

                  ))}

                </div>

                {/* SUBMISSION METHODS */}

                <h3>Submit Your Assignment</h3>

                <div className="sa-submission-tabs">

                  <button

                    type="button"

                    disabled={evaluating}

                    aria-pressed={
                      submissionType === "image"
                    }

                    className={
                      submissionType === "image"
                        ? "active"
                        : ""
                    }

                    onClick={() =>
                      changeSubmissionType("image")
                    }

                  >

                    <UploadCloud size={18} />

                    Upload Image

                  </button>

                  <button

                    type="button"

                    disabled={evaluating}

                    aria-pressed={
                      submissionType === "figma"
                    }

                    className={
                      submissionType === "figma"
                        ? "active"
                        : ""
                    }

                    onClick={() =>
                      changeSubmissionType("figma")
                    }

                  >

                    <Link2 size={18} />

                    Figma URL

                  </button>

                </div>

                {/* IMAGE UPLOAD */}

                {submissionType === "image" && (

                  <label className="sa-upload">

                    <UploadCloud size={38} />

                    <strong>

                      {file

                        ? file.name

                        : "Click to upload your design"}

                    </strong>

                    <span>

                      PNG, JPG — Maximum 10 MB

                    </span>

                    <input
                      type="file"
                      accept=".png,.jpg,.jpeg"
                      onChange={handleFile}
                      disabled={evaluating}
                    />

                  </label>

                )}

                {/* FIGMA URL INPUT */}

                {submissionType === "figma" && (

                  <div className="sa-figma-input">

                    <label htmlFor="figma-url">

                      Figma Design URL

                    </label>

                    <input

                      id="figma-url"

                      type="url"

                      placeholder="https://www.figma.com/design/..."

                      value={figmaUrl}

                      disabled={evaluating}

                      onChange={(e) => {

                        setFigmaUrl(e.target.value);

                        setError("");

                      }}

                    />

                    <p>

                      Select your design frame in Figma,
                      right-click and choose Copy link
                      to selection.

                    </p>

                    <small>

                      Ensure the evaluation service has
                      permission to access your Figma design.

                    </small>

                    {figmaUrl.trim() &&
                      validateFigmaUrl(figmaUrl) && (

                        <div className="sa-figma-valid">

                          <CheckCircle2 size={16} />

                          Valid Figma link format

                        </div>

                      )}

                  </div>

                )}

                {/* AI INFORMATION */}

                <div className="sa-ai-notice">

                  <Sparkles size={18} />

                  Your submitted design will be analyzed
                  by Gemini AI using the evaluation rubric.

                </div>

                {/* ERROR MESSAGE */}

                {error && (

                  <div
                    className="sa-error"
                    role="alert"
                  >

                    <AlertCircle size={18} />

                    {error}

                  </div>

                )}

                {/* LOADING STATE */}

                {evaluating && (

                  <div
                    className="sa-ai-processing"
                    role="status"
                  >

                    <Loader2
                      size={32}
                      className="sa-ai-spinner"
                    />

                    <h3>

                      {submissionType === "figma"

                        ? "Retrieving and evaluating Figma design..."

                        : "Evaluating your design..."

                      }

                    </h3>

                    <p>

                      {submissionType === "figma"

                        ? "Retrieving your Figma frame and analyzing it using Gemini AI."

                        : "Gemini is analyzing your design against the evaluation rubric."

                      }

                    </p>

                    <small>

                      Please wait. This may take a few
                      seconds or longer.

                    </small>

                  </div>

                )}

                {/* SUBMIT BUTTON */}

                <button

                  className="sa-submit"

                  onClick={handleSubmit}

                  disabled={

                    evaluating ||

                    (
                      submissionType === "image"

                        ? !file

                        : !figmaUrl.trim()
                    )

                  }

                >

                  {evaluating ? (

                    <>

                      <Loader2
                        size={18}
                        className="sa-ai-spinner"
                      />

                      Evaluating Assignment...

                    </>

                  ) : (

                    <>

                      <Sparkles size={18} />

                      Submit for AI Evaluation

                      <ArrowRight size={18} />

                    </>

                  )}

                </button>

              </>

            )}

            {/* UNDER REVIEW */}

            {["Submitted", "Under Review"]
              .includes(selected.status) && (

              <div className="sa-review">

                <Clock size={30} />

                <h3>{selected.status}</h3>

                {selected.submissionType === "figma"

                  ? (

                    <>

                      <p>Submission Type: Figma Design</p>

                      <a
                        href={selected.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sa-figma-link"
                      >

                        <Link2 size={16} />

                        View Submitted Figma Design

                      </a>

                    </>

                  )

                  : (

                    <p>File: {selected.fileName}</p>

                  )

                }

                {selected.aiEvaluationCompleted && (

                  <div className="sa-ai-completed">

                    <CheckCircle2 size={18} />

                    AI evaluation completed

                  </div>

                )}

                <p>

                  Your evaluation results will be
                  available after your facilitator
                  reviews and approves them.

                </p>

                <strong>

                  Pending Facilitator Approval

                </strong>

              </div>

            )}

            {/* APPROVED RESULTS */}

            {selected.status === "Evaluated" &&
              selected.approved && (

              <div className="sa-result">

                <CheckCircle2 size={32} />

                <h2>{selected.score}/100</h2>

                <strong>

                  Teacher-Approved Evaluation

                </strong>

                <h3>Feedback</h3>

                <p>{selected.feedback}</p>

              </div>

            )}

          </section>

        </div>

      )}

    </div>

  );
}
