import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Boxes,
  Folder,
  Files,
  LayoutDashboard,
  Clock3,
  Network,
  Wallet,
  FileText,
  PanelLeft,
  MessagesSquare,
  RotateCcw,
} from "lucide-react";
import { files } from "./service";
import "./style.css";
const links = [
  "Cases",
  "Evidence",
  "Overview",
  "Timeline",
  "Network",
  "Financial",
  "Report",
];
const tamil = [
  "வழக்குகள்",
  "ஆதாரம்",
  "கண்ணோட்டம்",
  "காலவரிசை",
  "தொடர்புகள்",
  "நிதி",
  "அறிக்கை",
];
const icons = [
  Folder,
  Files,
  LayoutDashboard,
  Clock3,
  Network,
  Wallet,
  FileText,
];
const base = ["Online financial fraud", "Empty case"];
const code = (i: number) => "CASE-" + String(i + 1).padStart(3, "0");
function App() {
  const [cases, setCases] = useState(base),
    [active, setActive] = useState(0),
    [page, go] = useState(-1),
    [assistantOpen, setAssistantOpen] = useState(false),
    [small, fold] = useState(false),
    [mobileNav, setMobileNav] = useState(false),
    [ta, lang] = useState(false),
    [sel, select] = useState(files),
    [loaded, load] = useState(false),
    [creating, create] = useState(false);
  function switchTo(i: number) {
    setAssistantOpen(false);
    setMobileNav(false);
    setActive(i);
    go(!i && loaded ? 2 : 1);
    create(false);
  }
  function toggleNav() {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setMobileNav((v) => !v);
    } else {
      fold((v) => !v);
    }
  }
  const inWorkspace = loaded && active === 0 && page >= 2;
  const brand = (
    <strong className="logo">
      <Boxes />
      {!small && "NEXUS"}
    </strong>
  );
  if (page < 0)
    return (
      <main className="entry">
        <article>
          <Boxes size={46} />
          <p className="label">NEXUS / PORTABLE PROTOTYPE</p>
          <h1>Investigation workspace</h1>
          <p>
            Explore a fictional case using call logs and bank records. No
            credentials or personal files needed.
          </p>
          <button className="primary" onClick={() => go(0)}>
            Enter demo as officer →
          </button>
        </article>
      </main>
    );
  return (
    <div
      className={
        "shell" +
        (small ? " small" : "") +
        (mobileNav ? " nav-open" : "")
      }
    >
      <div
        className="nav-backdrop"
        aria-hidden="true"
        onClick={() => setMobileNav(false)}
      />
      <nav>
        {brand}
        {links.map((label, i) => {
          const Icon = icons[i];
          return (
            <button
              key={label}
              title={label}
              aria-label={label}
              className={i === page ? "active" : ""}
              onClick={() => {
                if (i < 2) setAssistantOpen(false);
                setMobileNav(false);
                go(i);
                create(false);
              }}
            >
              <Icon size={18} />
              {(!small || mobileNav) && (ta ? tamil[i] : label)}
            </button>
          );
        })}
        <footer>{small && !mobileNav ? "SD" : "SD   /   Demo officer"}</footer>
      </nav>
      <section>
        <header>
          <button
            aria-label={small ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!small}
            onClick={toggleNav}
          >
            <PanelLeft size={17} />
          </button>
          <select
            aria-label="Switch case"
            value={active}
            onChange={(e) => switchTo(+e.target.value)}
          >
            {cases.map((_, i) => (
              <option value={i} key={i}>
                {code(i)}
              </option>
            ))}
          </select>
          <span className="tag">Prototype • Synthetic case</span>
          <i />
          {inWorkspace && (
            <button
              id="assistant-toggle"
              aria-controls="assistant"
              aria-expanded={assistantOpen}
              onClick={() => setAssistantOpen(!assistantOpen)}
            >
              <MessagesSquare size={17} />
              {ta ? "உதவியாளர்" : "Assistant"}
            </button>
          )}
          <button onClick={() => lang(!ta)}>{ta ? "English" : "தமிழ்"}</button>
          <button onClick={() => location.reload()}>
            <RotateCcw size={15} /> Reset
          </button>
        </header>
        <main
          className={
            inWorkspace && assistantOpen ? "with-assistant" : undefined
          }
        >
          {page === 0 ? (
            <>
              <p className="label">WORKSPACE</p>
              <h1>Cases</h1>
              <article>
                {cases.map((name, i) => (
                  <button className="case" key={i} onClick={() => switchTo(i)}>
                    <b>{code(i)}</b>
                    {name}
                    <i />
                    {i ? "Empty" : loaded ? "6 records" : "2 samples"} →
                  </button>
                ))}
                {creating ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const title = String(
                        new FormData(e.currentTarget).get("title"),
                      ).trim();
                      if (title) {
                        setCases([...cases, title]);
                        switchTo(cases.length);
                      }
                    }}
                  >
                    <input
                      name="title"
                      aria-label="Case title"
                      placeholder="Fictional case title"
                      required
                      maxLength={48}
                    />
                    <button>Create</button>
                  </form>
                ) : (
                  <button onClick={() => create(true)}>+ New demo case</button>
                )}
              </article>
            </>
          ) : active !== 0 ? (
            <article>
              <h1>{cases[active]}</h1>
              <p>No evidence in this demo case. Samples belong to CASE-001.</p>
              <button onClick={() => switchTo(0)}>Open CASE-001</button>
            </article>
          ) : page === 1 || !loaded ? (
            <>
              <p className="label">CASE-001 / SAMPLE INTAKE</p>
              <h1>Select evidence</h1>
              <article>
                <p>
                  Select both fictional files to compare calls and transactions.
                </p>
                {files.map((f, i) => (
                  <label key={f} className="case">
                    <input
                      type="checkbox"
                      checked={sel.includes(f)}
                      onChange={() =>
                        select(
                          sel.includes(f)
                            ? sel.filter((s) => s !== f)
                            : [...sel, f],
                        )
                      }
                    />
                    <b>{f}</b>
                    {i ? "Bank statement" : "Call records"}
                    <i />3 rows
                  </label>
                ))}
                {sel.length < 2 && (
                  <p>
                    Missing{" "}
                    {files.filter((f) => !sel.includes(f)).join(" and ")}. Both
                    samples are required.
                  </p>
                )}
                <button
                  className="primary"
                  disabled={sel.length !== 2}
                  onClick={() => {
                    load(true);
                    go(2);
                  }}
                >
                  Load selected samples
                </button>
              </article>
            </>
          ) : (
            <Workspace
              page={page}
              go={go}
              assistantOpen={assistantOpen}
              setAssistantOpen={setAssistantOpen}
            />
          )}
        </main>
      </section>
    </div>
  );
}
import Workspace from "./Workspace";
createRoot(document.getElementById("root")!).render(<App />);
