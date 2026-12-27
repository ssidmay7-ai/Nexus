import {
  Files,
  ListOrdered,
  ArrowDownLeft,
  ArrowUpRight,
  Clock3,
  ArrowRightLeft,
  MessagesSquare,
  PanelRightClose,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import {
  records,
  anchor,
  nearby,
  debits,
  total,
  describe,
  money,
  type Row,
} from "./service";
import {
  answer,
  prompts,
  ownershipQuestion,
  callFinding,
  type Finding,
} from "./assistant";
export default function Workspace({
  page,
  go,
  assistantOpen,
  setAssistantOpen,
}: {
  page: number;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  go: (p: number) => void;
}) {
  const [win, setWin] = useState(10),
    [kind, setKind] = useState("All"),
    [source, open] = useState<Row>(),
    [query, search] = useState(""),
    [reverse, sort] = useState(false);
  const [history, chat] = useState<string[]>([]),
    [input, type] = useState(""),
    [draft, setDraft] = useState<Finding[]>([]),
    [note, remark] = useState(""),
    [scale, zoom] = useState(1),
    [link, edge] = useState("P → Q");
  const citation = useRef<HTMLButtonElement>(null);
  const conversation = useRef<HTMLDivElement>(null);
  const collapseButton = useRef<HTMLButtonElement>(null);
  function collapse() {
    setAssistantOpen(false);
    document.getElementById("assistant-toggle")?.focus();
  }
  useEffect(() => {
    if (assistantOpen) collapseButton.current?.focus({ preventScroll: true });
  }, [assistantOpen]);
  useEffect(() => {
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (source) open(undefined);
      else if (assistantOpen) collapse();
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [assistantOpen, source, setAssistantOpen]);
  useEffect(() => {
    if (!source && citation.current) {
      citation.current.focus({ preventScroll: true });
      citation.current = null;
    }
  }, [source]);
  function ask(q: string) {
    if (!q.trim()) return;
    chat([...history, q.trim()]);
  }
  useEffect(() => {
    const list = conversation.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [history]);
  const saveButton = (a: Finding) =>
    draft.some((f) => f.text === a.text) ? (
      <button onClick={() => go(6)}>View saved report →</button>
    ) : (
      <button className="primary" onClick={() => setDraft([...draft, a])}>
        Add to report
      </button>
    );
  const calls = nearby(win);
  const cite = (r: Row) => (
    <button
      key={r.row}
      className="cite"
      onClick={(event) => {
        citation.current = event.currentTarget;
        search("");
        open(r);
      }}
    >
      {r.file} · {r.row}
    </button>
  );
  const events = (rows: Row[]) =>
    rows.map((r) => (
      <div
        key={r.row}
        className={
          "event " +
          (r === anchor
            ? "anchor"
            : !r.value && !calls.includes(r)
              ? "outside"
              : "")
        }
      >
        <time>{r.time}</time>
        <strong className={r.kind}>{r.kind}</strong>
        <span>{describe(r)}</span>
        {cite(r)}
      </div>
    ));
  const flow = (
    <article>
      <h2>
        <ArrowRightLeft size={18} />
        Where the money went
      </h2>
      <p>Account A received {money(anchor.value)} at 10:10.</p>
      {debits.map((r) => (
        <div className="transfer" key={r.row}>
          <div className="line">
            <b>A → {r.to}</b>
            <small>{(100 * Math.abs(r.value)) / anchor.value}%</small>
            <i />
            {money(r.value)} {cite(r)}
          </div>
          <div className="track">
            <div
              style={{ width: (100 * Math.abs(r.value)) / anchor.value + "%" }}
            />
          </div>
        </div>
      ))}
      <small>
        Two transfers in four minutes. The amounts match the credit.
      </small>
    </article>
  );
  const metrics = (
    <article className="metrics">
      {(
        [
          [Files, "Source files", new Set(records.map((r) => r.file)).size],
          [ListOrdered, "Events", records.length],
          [ArrowDownLeft, "Credit at " + anchor.time, money(anchor.value)],
          [
            ArrowUpRight,
            "Debits by " + debits.at(-1)?.time,
            money(total(debits)),
          ],
        ] as const
      ).map(([Icon, label, v]) => (
        <div key={label}>
          <span>
            <Icon size={16} />
            {label}
          </span>
          <b>{v}</b>
        </div>
      ))}
    </article>
  );
  const timeline = (
    <article>
      <div className="line">
        <h2>
          <Clock3 size={18} />
          Events near the deposit
        </h2>
        <i />
        <div className="window" role="group" aria-label="Time window">
          {[5, 10].map((w) => (
            <button aria-pressed={win === w} key={w} onClick={() => setWin(w)}>
              ±{w} min
            </button>
          ))}
        </div>
      </div>
      <p className="matches">
        <strong>
          {calls.length} matching {calls.length === 1 ? "call" : "calls"}
        </strong>{" "}
        {win === 10 ? "10:00 – 10:20" : "10:05 – 10:15"} · Grey rows fall
        outside this window
      </p>
      {page === 3 && (
        <select
          aria-label="Filter events"
          value={kind}
          onChange={(e) => setKind(e.target.value)}
        >
          {["All", "Call", "Credit", "Debit"].map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      )}
      {events(
        records.filter((r) => page !== 3 || kind === "All" || r.kind === kind),
      )}
      <div className="line actions">
        {saveButton(callFinding(win))}
        {page === 2 && (
          <button onClick={() => go(3)}>Explore timeline →</button>
        )}
      </div>
    </article>
  );
  return (
    <>
      <div className="case-view">
        <p className="label">CASE-001 / CHENNAI / UNDER INVESTIGATION</p>
        <h1>
          {
            [
              "",
              "",
              "Online financial fraud",
              "Timeline",
              "Network",
              "Financial analysis",
              "Report preview",
            ][page]
          }
        </h1>
        {page === 2 && (
          <>
            {metrics}
            <div className="split">
              {timeline}
              <div>
                {flow}
                <article className="review">
                  <h2>
                    <MessagesSquare size={18} />
                    Review the evidence
                  </h2>
                  <p>{ownershipQuestion}</p>
                  <button
                    onClick={() => {
                      setAssistantOpen(true);
                      ask(ownershipQuestion);
                    }}
                  >
                    Ask simulated assistant →
                  </button>
                </article>
              </div>
            </div>
          </>
        )}
        {page === 3 && timeline}
        {page === 5 && (
          <>
            {metrics}
            {flow}
            <article>
              <h2>Bank transactions</h2>
              {events(records.filter((r) => r.value))}
            </article>
          </>
        )}
        {page === 4 && (
          <article>
            <h2>Recorded relationships</h2>
            <p>
              Choose a connection to inspect its evidence. No record connects P
              to account A.
            </p>
            <div className="line">
              <button onClick={() => zoom(Math.min(1.6, scale + 0.2))}>
                Zoom in
              </button>
              <button onClick={() => zoom(Math.max(0.6, scale - 0.2))}>
                Zoom out
              </button>
              <button onClick={() => zoom(1)}>Fit</button>
            </div>
            <div style={{ overflow: "auto" }}>
              <svg
                style={{ width: scale * 100 + "%", display: "block" }}
                viewBox="0 0 880 300"
              >
                {(
                  [
                    ["P → Q", 100, 150, 335, 150, "3 calls"],
                    ["A → B", 530, 150, 790, 65, "₹3,00,000"],
                    ["A → C", 530, 150, 790, 235, "₹2,00,000"],
                  ] as const
                ).map(([label, x, y, X, Y, v]) => (
                  <g
                    key={label}
                    role="button"
                    aria-label={label}
                    tabIndex={0}
                    onClick={() => edge(label)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") edge(label);
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <line
                      x1={x}
                      x2={X}
                      y1={y}
                      y2={Y}
                      stroke={link === label ? "#00746b" : "#829aaa"}
                      strokeWidth="4"
                    />
                    <text
                      x={(x + X) / 2}
                      y={(y + Y) / 2 + (Y > y ? 43 : -34)}
                      textAnchor="middle"
                    >
                      {label} · {v}
                    </text>
                  </g>
                ))}
                {(
                  [
                    ["P", 100, 150],
                    ["Q", 335, 150],
                    ["A", 530, 150],
                    ["B", 790, 65],
                    ["C", 790, 235],
                  ] as const
                ).map(([name, x, y]) => (
                  <g key={name}>
                    <circle
                      cx={x}
                      cy={y}
                      r="41"
                      fill={x < 400 ? "#163856" : "#006c63"}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill="white"
                      fontSize="13"
                    >
                      {x < 400 ? "Phone " : "Acct "}
                      {name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
            <h2>{link} · Supporting rows</h2>
            {events(
              link === "P → Q"
                ? records.filter((r) => !r.value)
                : debits.filter((r) => link.endsWith(r.to)),
            )}
          </article>
        )}
        {page === 6 && (
          <article>
            <h2>CASE-001 · Online financial fraud</h2>
            <p>Prototype • Synthetic case • Officer review required</p>
            {!draft.length && (
              <button onClick={() => go(3)}>Choose a timeline finding →</button>
            )}
            {draft.map((a, i) => (
              <div key={i} className="detail">
                <b>{a.text}</b>
                <div className="line actions">
                  {a.rows.map(cite)}
                  <button
                    className="remove"
                    onClick={() => setDraft(draft.filter((f) => f !== a))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <p>Event timing alone cannot establish involvement or ownership.</p>
            <label>
              Investigator remarks
              <textarea
                rows={4}
                value={note}
                onChange={(e) => remark(e.target.value)}
              />
            </label>
            <pre>{note}</pre>
            <button
              className="primary"
              disabled={!draft.length}
              onClick={() => window.print()}
            >
              Print preview
            </button>
          </article>
        )}
      </div>
      <aside
        id="assistant"
        aria-label="Simulated assistant"
        hidden={!assistantOpen}
      >
        <div className="panel-heading">
          <div className="line">
            <h2>
              <MessagesSquare size={18} />
              Simulated assistant
            </h2>
            <i />
            <button
              ref={collapseButton}
              aria-label="Collapse assistant"
              title="Collapse assistant (Esc)"
              onClick={collapse}
            >
              <PanelRightClose size={18} />
            </button>
          </div>
          <small>CASE-001 · Check each source before saving.</small>
        </div>
        <div className="conversation" ref={conversation}>
          <div className="questions">
            <b>Try a sample question</b>
            {prompts.map((q) => (
              <button key={q} onClick={() => ask(q)}>
                {q}
              </button>
            ))}
          </div>
          <div role="log" aria-label="Conversation">
            {history.map((q, i) => {
              const a = answer(q);
              return (
                <article key={i}>
                  <strong>{q}</strong>
                  <p>{a.text}</p>
                  <div className="line">{a.rows.map(cite)}</div>
                  {a.rows.length > 0 && (
                    <div className="line actions">
                      {saveButton(a)}
                      <button onClick={() => go(3)}>View timeline</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
            type("");
          }}
        >
          <input
            aria-label="Sample question"
            placeholder="Enter a sample question"
            value={input}
            onChange={(e) => type(e.target.value)}
            required
          />
          <button className="primary" disabled={!input.trim()}>
            Ask
          </button>
        </form>
      </aside>
      {source && (
        <div className="shade" onClick={() => open(undefined)}>
          <aside
            role="dialog"
            aria-label="Source viewer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="line">
              <h2>{source.file}</h2>
              <i />
              <button autoFocus onClick={() => open(undefined)}>
                Close
              </button>
            </div>
            <p>Read-only • Synthetic excerpt</p>
            <div className="anchor detail">
              Row {source.row} · {source.time} · {describe(source)}
            </div>
            <div className="line">
              <input
                placeholder="Search rows"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <button onClick={() => sort(!reverse)}>
                Time {reverse ? "↓" : "↑"}
              </button>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {["Row", "Time", "From", "To", "Amount"].map((t) => (
                      <th key={t}>{t}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {records
                    .filter(
                      (r) =>
                        r.file === source.file &&
                        [r.row, r.time, describe(r)]
                          .join(" ")
                          .toLowerCase()
                          .includes(query.toLowerCase()),
                    )
                    .sort((a, b) => (reverse ? b.row - a.row : a.row - b.row))
                    .map((r) => (
                      <tr key={r.row} className={source === r ? "anchor" : ""}>
                        <td>
                          <button onClick={() => open(r)}>{r.row}</button>
                        </td>
                        <td>{r.time}</td>
                        <td>{r.from}</td>
                        <td>{r.to}</td>
                        <td>{r.value ? money(r.value) : "—"}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
