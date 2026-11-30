
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Search,
  Clock,
  CheckCircle2,
  BrainCircuit,
  ArrowRight,
  ArrowLeft,
  Layers,
  Palette,
  Layout,
  Accessibility,
  Smartphone,
  Type,
  MousePointer
} from "lucide-react";

import "./Student.css";

const modules = [
  {
    id: 1,
    title: "Introduction to UI/UX Design",
    category: "Fundamentals",
    description: "Understand the fundamentals of user interface and user experience design.",
    duration: "30 min",
    progress: 100,
    icon: BookOpen,
    content: "UI design focuses on the visual appearance of a product, while UX design focuses on the overall experience of using it.",
    example: "A banking application with clear buttons and easy money transfers demonstrates good UI and UX."
  },
  {
    id: 2,
    title: "Visual Hierarchy",
    category: "Design Principles",
    description: "Learn how to guide users through a design using size, contrast and spacing.",
    duration: "45 min",
    progress: 75,
    icon: Layers,
    content: "Visual hierarchy organizes elements according to their importance using size, color, contrast, position and spacing.",
    example: "A large heading attracts attention before smaller supporting text."
  },
  {
    id: 3,
    title: "Color Theory and Typography",
    category: "Design Principles",
    description: "Explore color combinations, fonts and readable interfaces.",
    duration: "40 min",
    progress: 60,
    icon: Palette,
    content: "Color theory helps designers select harmonious colors. Typography improves readability through appropriate fonts, sizes and spacing.",
    example: "Dark text on a light background improves readability."
  },
  {
    id: 4,
    title: "Accessibility and Usability",
    category: "Accessibility",
    description: "Create inclusive interfaces that everyone can use.",
    duration: "50 min",
    progress: 40,
    icon: Accessibility,
    content: "Accessibility ensures that people with different abilities can use digital products. Usability measures how easily users accomplish their goals.",
    example: "Adding alternative text to images helps screen reader users."
  },
  {
    id: 5,
    title: "Navigation and Information Architecture",
    category: "Design Principles",
    description: "Organize information and create intuitive navigation.",
    duration: "35 min",
    progress: 0,
    icon: Layout,
    content: "Information architecture organizes content logically. Navigation helps users locate information and move between pages.",
    example: "A clearly labeled sidebar helps students find assignments and learning modules."
  },
  {
    id: 6,
    title: "Responsive Design",
    category: "Practical Skills",
    description: "Build interfaces that adapt to different screen sizes.",
    duration: "45 min",
    progress: 0,
    icon: Smartphone,
    content: "Responsive design uses flexible layouts, images and media queries to adapt interfaces to different devices.",
    example: "A desktop navigation bar becomes a compact menu on mobile devices."
  },
  {
    id: 7,
    title: "Typography and Readability",
    category: "Practical Skills",
    description: "Improve content readability using effective typography.",
    duration: "25 min",
    progress: 0,
    icon: Type,
    content: "Typography involves selecting and arranging text to make information readable and visually appealing.",
    example: "Consistent heading sizes help users understand the structure of a page."
  },
  {
    id: 8,
    title: "Interaction Design",
    category: "Practical Skills",
    description: "Design meaningful interactions and user feedback.",
    duration: "40 min",
    progress: 0,
    icon: MousePointer,
    content: "Interaction design focuses on how users interact with digital products through buttons, forms, animations and feedback.",
    example: "Displaying a success message after submitting an assignment confirms that the action was completed."
  }
];

export default function LearningModules() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [moduleList, setModuleList] = useState(modules);

  const categories = [
    "All",
    "Fundamentals",
    "Design Principles",
    "Accessibility",
    "Practical Skills"
  ];

  const filteredModules = moduleList.filter((module) => {
    return (
      module.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || module.category === category)
    );
  });

  const completed = moduleList.filter(
    (module) => module.progress === 100
  ).length;

  function completeModule() {
    setModuleList((previous) =>
      previous.map((module) =>
        module.id === selected.id
          ? { ...module, progress: 100 }
          : module
      )
    );

    setSelected(null);
  }

  function askDoubt() {
    navigate("/student/assistant", {
      state: {
        moduleId: selected.id,
        topic: selected.title,
        content: selected.content
      }
    });
  }

  if (selected) {
    return (
      <div className="student-learning">
        <button
          className="lm-back"
          onClick={() => setSelected(null)}
        >
          <ArrowLeft size={18} />
          Back to Learning Modules
        </button>

        <section className="lm-detail">
          <span className="lm-category">
            {selected.category}
          </span>

          <h1>{selected.title}</h1>
          <p>{selected.description}</p>

          <div className="lm-duration">
            <Clock size={17} />
            {selected.duration}
          </div>

          <div className="lm-content">
            <h2>Understanding the Concept</h2>
            <p>{selected.content}</p>
          </div>

          <div className="lm-example">
            <h3>Real-world Example</h3>
            <p>{selected.example}</p>
          </div>

          <div className="lm-understanding">
            <h2>Did you understand this concept?</h2>

            <p>
              Complete the module or get personalized
              help from your AI learning assistant.
            </p>

            <div className="lm-actions">
              <button
                className="lm-clear-btn"
                onClick={completeModule}
              >
                <CheckCircle2 size={20} />
                Clear — I understood
              </button>

              <button
                className="lm-doubt-btn"
                onClick={askDoubt}
              >
                <BrainCircuit size={20} />
                Doubt — I need help
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="student-learning">
      <div className="lm-heading">
        <div>
          <h1>Learning Modules</h1>
          <p>
            Explore concepts, develop your design skills
            and learn at your own pace.
          </p>
        </div>

        <div className="lm-completed">
          <CheckCircle2 size={22} />
          {completed}/{moduleList.length} Completed
        </div>
      </div>

      <div className="lm-search">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search learning modules..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="lm-filters">
        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "lm-filter active"
                : "lm-filter"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="lm-grid">
        {filteredModules.map((module) => {
          const Icon = module.icon;

          return (
            <article className="lm-card" key={module.id}>
              <div className="lm-card-top">
                <div className="lm-icon">
                  <Icon size={27} />
                </div>

                <span
                  className={
                    module.progress === 100
                      ? "lm-status completed"
                      : "lm-status"
                  }
                >
                  {module.progress === 100
                    ? "Completed"
                    : module.progress > 0
                    ? "In Progress"
                    : "Not Started"}
                </span>
              </div>

              <span className="lm-category">
                {module.category}
              </span>

              <h3>{module.title}</h3>
              <p>{module.description}</p>

              <div className="lm-duration">
                <Clock size={15} />
                {module.duration}
              </div>

              <div className="lm-progress-label">
                <span>Progress</span>
                <strong>{module.progress}%</strong>
              </div>

              <div className="lm-progress-track">
                <div
                  className="lm-progress-fill"
                  style={{ width: `${module.progress}%` }}
                />
              </div>

              <button
                className="lm-open-btn"
                onClick={() => setSelected(module)}
              >
                {module.progress === 100
                  ? "Review Module"
                  : module.progress > 0
                  ? "Continue Learning"
                  : "Start Learning"}

                <ArrowRight size={17} />
              </button>
            </article>
          );
        })}
      </div>

      {filteredModules.length === 0 && (
        <div className="lm-empty">
          No learning modules found.
        </div>
      )}
    </div>
  );
}
