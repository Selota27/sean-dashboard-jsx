import { useState } from "react";

const WEEK_DATA = [
  {
    day: "Montag",
    blocks: [
      { time: "08:00–17:00", task: "Gen-Up (Vollzeit)", cat: "GU" },
      { time: "17:30–18:30", task: "Gym / Sport", cat: "LIFE" },
      { time: "19:00–20:00", task: "Nouis Nouis: Admin & Planung", cat: "NN" },
      { time: "20:00–20:30", task: "Blaulicht Finance: Content-Check", cat: "BF" },
    ],
  },
  {
    day: "Dienstag",
    blocks: [
      { time: "08:00–17:00", task: "Gen-Up (Vollzeit)", cat: "GU" },
      { time: "17:30–18:30", task: "Gym / Sport", cat: "LIFE" },
      { time: "19:00–21:00", task: "Nouis Nouis: Hands-on (Möbel / Sourcing / Content)", cat: "NN" },
    ],
  },
  {
    day: "Mittwoch",
    blocks: [
      { time: "08:00–17:00", task: "Gen-Up (Vollzeit)", cat: "GU" },
      { time: "17:30–18:30", task: "Gym / Sport", cat: "LIFE" },
      { time: "19:00–20:00", task: "Lernen / Skill Building", cat: "LEARN" },
      { time: "20:00–20:30", task: "Blaulicht Finance: Posting", cat: "BF" },
    ],
  },
  {
    day: "Donnerstag",
    blocks: [
      { time: "08:00–17:00", task: "Gen-Up (Vollzeit)", cat: "GU" },
      { time: "17:30–18:30", task: "Gym / Sport", cat: "LIFE" },
      { time: "19:00–21:00", task: "Nouis Nouis: Hands-on (Möbel / Sourcing / Content)", cat: "NN" },
    ],
  },
  {
    day: "Freitag",
    blocks: [
      { time: "08:00–17:00", task: "Gen-Up (Vollzeit)", cat: "GU" },
      { time: "17:30–18:30", task: "Gym / Sport oder Off", cat: "LIFE" },
      { time: "19:00–20:00", task: "Nouis Nouis: Social Media / Marketing", cat: "NN" },
      { time: "20:00+", task: "Freizeit / Social", cat: "LIFE" },
    ],
  },
  {
    day: "Samstag",
    blocks: [
      { time: "09:00–13:00", task: "Nouis Nouis: Hauptblock (Produktion, Fotoshoot)", cat: "NN" },
      { time: "13:00–14:00", task: "Blaulicht Finance: Wochenplanung", cat: "BF" },
      { time: "14:00+", task: "Freizeit / Persönliches", cat: "LIFE" },
    ],
  },
  {
    day: "Sonntag",
    blocks: [
      { time: "10:00–10:30", task: "Weekly Review (alle Projekte)", cat: "REVIEW" },
      { time: "10:30–12:00", task: "Nouis Nouis: Strategie & Finanzen", cat: "NN" },
      { time: "12:00+", task: "Ruhetag / Erholung / Meal Prep", cat: "LIFE" },
    ],
  },
];

const CAT_STYLES = {
  GU: { bg: "#f5f5f5", label: "Gen-Up" },
  NN: { bg: "#e8e8e8", label: "Nouis Nouis" },
  BF: { bg: "#d9d9d9", label: "Blaulicht" },
  LIFE: { bg: "#ffffff", label: "Persönlich" },
  LEARN: { bg: "#ececec", label: "Lernen" },
  REVIEW: { bg: "#d0d0d0", label: "Review" },
};

const ROADMAP = [
  {
    week: "Woche 1–2",
    title: "Fundament",
    tasks: [
      { text: "Business-Modell definieren: Einzelstücke, Auftragsarbeit oder beides?", done: false },
      { text: "Preismodell: Material + Arbeitszeit + Marge = Mindestpreis pro Stück", done: false },
      { text: "Rollen klären: Wer macht was? (Sean = Kreativ/Marketing, Hieu = Produktion?)", done: false },
      { text: "Rechtliches: Läuft Nouis Nouis über SLT oder eigene GbR?", done: false },
      { text: "Instagram einrichten + erste 9 Posts (Grid-Ästhetik) planen", done: false },
    ],
    deliverable: "Business Canvas, Preisliste, Rollenverteilung, Account live",
  },
  {
    week: "Woche 3–4",
    title: "Supply chain & Prozess",
    tasks: [
      { text: "Sourcing systematisieren: Kleinanzeigen, Sperrmüll, Händler, Spenden", done: false },
      { text: "Werkstatt/Lager klären: Wo, wie, Kosten?", done: false },
      { text: "Workflow dokumentieren: Sourcing → Aufbereitung → Foto → Listing → Verkauf", done: false },
      { text: "Erste 3–5 Pieces fertigstellen + professionell fotografieren", done: false },
      { text: "Content-Strategie: Vorher/Nachher, Process-Videos, Storytelling", done: false },
    ],
    deliverable: "Sourcing-Liste, dokumentierter Workflow, 5 Produkte fotografiert",
  },
  {
    week: "Woche 5–6",
    title: "Go-to-market",
    tasks: [
      { text: "Verkaufskanäle entscheiden: IG DM, Kleinanzeigen, Shop, lokal?", done: false },
      { text: "Pricing live setzen: Erste Stücke listen", done: false },
      { text: "Content-Maschine: 3–4 Posts/Woche + Stories starten", done: false },
      { text: "Lokale Reichweite: Flyer, Community-Gruppen, Facebook", done: false },
      { text: "Erstes Kundenfeedback einholen", done: false },
    ],
    deliverable: "Listings live, Content-Kalender 4 Wochen, mind. 3 Anfragen",
  },
  {
    week: "Woche 7–8",
    title: "Optimieren & skalieren",
    tasks: [
      { text: "Review: Was hat sich verkauft, was nicht?", done: false },
      { text: "Unit Economics: Verdient ihr pro Stück? Zeit vs. Ertrag ehrlich bewerten", done: false },
      { text: "Prozesse straffen: Bottlenecks identifizieren", done: false },
      { text: "Wachstum planen: Mehr Sourcing? Höhere Preise? Neue Kanäle?", done: false },
      { text: "Finanzen: Einnahmen/Ausgaben-Tabelle, Gewinnverteilung", done: false },
    ],
    deliverable: "Erste Finanzbilanz, optimierter Prozess, Go/No-Go Entscheidung",
  },
];

const PROJECTS = [
  {
    name: "Gen-Up",
    scores: { cash: 5, time: 2, skill: 4, scale: 2, fun: 3 },
    verdict: "Halten",
    note: "Dein Fundament. Zahlt Rechnungen, baut Skills, gibt Zugang zu echten Kunden.",
  },
  {
    name: "Blaulicht Finance",
    scores: { cash: 4, time: 5, skill: 3, scale: 3, fun: 3 },
    verdict: "Halten",
    note: "500€/Monat für 2–3h/Woche = bester ROI aller Projekte.",
  },
  {
    name: "Nouis Nouis",
    scores: { cash: 2, time: 2, skill: 4, scale: 3, fun: 5 },
    verdict: "Aufbauen",
    note: "Hohes Potenzial, aber noch kein Cashflow. Nächste 8 Wochen entscheiden.",
  },
  {
    name: "SHIFTY",
    scores: { cash: 1, time: 1, skill: 3, scale: 4, fun: 4 },
    verdict: "Pausiert",
    note: "Lager da, Brand existiert. Keine Zeit, kein Marketing-Budget. Warten.",
  },
  {
    name: "KI-Consulting",
    scores: { cash: 1, time: 1, skill: 3, scale: 4, fun: 3 },
    verdict: "Warten",
    note: "Gute Idee, aber keine freie Stunde. Frühestens Q3 2026.",
  },
  {
    name: "Social Media Agentur",
    scores: { cash: 1, time: 1, skill: 3, scale: 3, fun: 3 },
    verdict: "Warten",
    note: "Erst wenn 2–3 weitere Kunden organisch kommen.",
  },
];

const weights = { cash: 3, time: 2, skill: 1.5, scale: 1, fun: 1 };
const maxScore = Object.values(weights).reduce((a, b) => a + b, 0) * 5;

function getWeightedScore(scores) {
  return Object.entries(scores).reduce((sum, [k, v]) => sum + v * weights[k], 0);
}

function ScoreBar({ value, max = 5 }) {
  return (
    <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
      {Array.from({ length: max }, (_, i) => (
        <div
          key={i}
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "2px",
            background: i < value ? "#1a1a1a" : "#e0e0e0",
            transition: "background 0.2s",
          }}
        />
      ))}
    </div>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("week");
  const [roadmap, setRoadmap] = useState(ROADMAP);
  const [expandedWeek, setExpandedWeek] = useState(0);
  const [expandedProject, setExpandedProject] = useState(null);

  const toggleTask = (weekIdx, taskIdx) => {
    setRoadmap((prev) =>
      prev.map((week, wi) =>
        wi === weekIdx
          ? {
              ...week,
              tasks: week.tasks.map((t, ti) =>
                ti === taskIdx ? { ...t, done: !t.done } : t
              ),
            }
          : week
      )
    );
  };

  const getProgress = (week) => {
    const done = week.tasks.filter((t) => t.done).length;
    return Math.round((done / week.tasks.length) * 100);
  };

  const tabs = [
    { id: "week", label: "Wochenplan" },
    { id: "roadmap", label: "Roadmap" },
    { id: "matrix", label: "Prioritäten" },
  ];

  return (
    <div style={{ fontFamily: "'Suisse Intl', 'Helvetica Neue', Helvetica, Arial, sans-serif", color: "#1a1a1a", maxWidth: "720px", margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.5px", margin: 0, lineHeight: 1.2 }}>
          Struktur & Prioritäten
        </h1>
        <p style={{ fontSize: "13px", color: "#888", marginTop: "4px", letterSpacing: "0.5px", textTransform: "uppercase" }}>
          Sean Tayarat — März 2026
        </p>
      </div>

      <div style={{ display: "flex", gap: "0", borderBottom: "1px solid #1a1a1a", marginBottom: "1.5rem" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: activeTab === tab.id ? 600 : 400,
              letterSpacing: "0.3px",
              background: activeTab === tab.id ? "#1a1a1a" : "transparent",
              color: activeTab === tab.id ? "#fff" : "#1a1a1a",
              border: "1px solid #1a1a1a",
              borderBottom: "none",
              cursor: "pointer",
              transition: "all 0.15s",
              textTransform: "uppercase",
              marginBottom: "-1px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "week" && (
        <div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "1.25rem" }}>
            {Object.entries(CAT_STYLES).map(([key, val]) => (
              <span
                key={key}
                style={{
                  fontSize: "11px",
                  padding: "3px 10px",
                  border: "1px solid #ccc",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  background: val.bg,
                }}
              >
                {val.label}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "1.25rem" }}>
            {[
              { label: "Gen-Up", value: "40h" },
              { label: "Nouis Nouis", value: "~12h" },
              { label: "Blaulicht", value: "~2.5h" },
              { label: "Gym", value: "~5h" },
              { label: "Lernen", value: "~1h" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  padding: "8px 14px",
                  border: "1px solid #1a1a1a",
                  flex: "1",
                  minWidth: "100px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.3px" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#666", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {WEEK_DATA.map((day) => (
            <div key={day.day} style={{ marginBottom: "6px" }}>
              <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", padding: "6px 0", borderBottom: "1px solid #1a1a1a" }}>
                {day.day}
              </div>
              {day.blocks.map((block, i) => (
                <div
                  key={i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr 60px",
                    gap: "12px",
                    padding: "8px 0",
                    borderBottom: "1px solid #eee",
                    fontSize: "13px",
                    alignItems: "center",
                    background: CAT_STYLES[block.cat]?.bg || "#fff",
                    paddingLeft: "8px",
                    paddingRight: "8px",
                  }}
                >
                  <span style={{ fontFamily: "monospace", fontSize: "12px", color: "#666" }}>{block.time}</span>
                  <span>{block.task}</span>
                  <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.5px", color: "#888", textAlign: "right" }}>
                    {block.cat}
                  </span>
                </div>
              ))}
            </div>
          ))}

          <div style={{ marginTop: "1.5rem", padding: "16px", border: "1px solid #1a1a1a" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
              Grundprinzipien
            </div>
            <div style={{ fontSize: "13px", lineHeight: 1.7, color: "#333" }}>
              <strong>Timeboxing statt To-Do-Listen.</strong> Wenn etwas keinen festen Slot hat, passiert es nicht.
              <br /><strong>Energy Management.</strong> Kreative Arbeit morgens, Routine abends.
              <br /><strong>Batch Days.</strong> Nouis Nouis bekommt geblockte Tage, nicht 30min hier und da.
              <br /><strong>Weekly Review.</strong> Sonntag 30min: Was lief, was nicht, was wird anders.
            </div>
          </div>
        </div>
      )}

      {activeTab === "roadmap" && (
        <div>
          <div style={{ display: "flex", gap: "4px", marginBottom: "1.5rem" }}>
            {roadmap.map((week, i) => {
              const progress = getProgress(week);
              return (
                <div key={i} style={{ flex: 1, height: "4px", background: "#e0e0e0", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${progress}%`, background: "#1a1a1a", transition: "width 0.3s" }} />
                </div>
              );
            })}
          </div>

          {roadmap.map((week, wi) => (
            <div key={wi} style={{ marginBottom: "8px", border: "1px solid #1a1a1a" }}>
              <button
                onClick={() => setExpandedWeek(expandedWeek === wi ? -1 : wi)}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 16px",
                  background: expandedWeek === wi ? "#1a1a1a" : "#fff",
                  color: expandedWeek === wi ? "#fff" : "#1a1a1a",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "13px",
                  transition: "all 0.15s",
                }}
              >
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>{week.week}</span>
                  <span style={{ opacity: 0.7 }}>{week.title}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "11px", opacity: 0.7 }}>{getProgress(week)}%</span>
                  <span style={{ fontSize: "16px", transition: "transform 0.2s", transform: expandedWeek === wi ? "rotate(180deg)" : "rotate(0)" }}>
                    ▾
                  </span>
                </div>
              </button>

              {expandedWeek === wi && (
                <div style={{ padding: "16px" }}>
                  {week.tasks.map((task, ti) => (
                    <div
                      key={ti}
                      onClick={() => toggleTask(wi, ti)}
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        padding: "8px 0",
                        borderBottom: ti < week.tasks.length - 1 ? "1px solid #eee" : "none",
                        cursor: "pointer",
                        userSelect: "none",
                      }}
                    >
                      <div
                        style={{
                          width: "18px",
                          height: "18px",
                          border: "1.5px solid #1a1a1a",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "1px",
                          background: task.done ? "#1a1a1a" : "transparent",
                          transition: "all 0.15s",
                        }}
                      >
                        {task.done && (
                          <svg width="10" height="10" viewBox="0 0 10 10">
                            <path d="M2 5L4 7L8 3" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                          </svg>
                        )}
                      </div>
                      <span
                        style={{
                          fontSize: "13px",
                          lineHeight: 1.5,
                          textDecoration: task.done ? "line-through" : "none",
                          color: task.done ? "#999" : "#1a1a1a",
                          transition: "all 0.15s",
                        }}
                      >
                        {task.text}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "10px 12px",
                      background: "#f5f5f5",
                      fontSize: "12px",
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "10px" }}>Deliverable: </span>
                    {week.deliverable}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === "matrix" && (
        <div>
          <div style={{ fontSize: "13px", lineHeight: 1.6, color: "#555", marginBottom: "1.25rem" }}>
            Gewichtung: Cashflow (3x) → Zeiteffizienz (2x) → Skillaufbau (1.5x) → Skalierbarkeit (1x) → Motivation (1x)
          </div>

          {PROJECTS.map((project, pi) => {
            const score = getWeightedScore(project.scores);
            const pct = Math.round((score / maxScore) * 100);
            const isExpanded = expandedProject === pi;

            return (
              <div
                key={pi}
                style={{
                  marginBottom: "6px",
                  border: "1px solid #1a1a1a",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
                onClick={() => setExpandedProject(isExpanded ? null : pi)}
              >
                <div style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "14px", fontWeight: 600 }}>{project.name}</span>
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.8px",
                          padding: "2px 8px",
                          border: "1px solid #1a1a1a",
                          background:
                            project.verdict === "Halten" ? "#1a1a1a" :
                            project.verdict === "Aufbauen" ? "#555" :
                            "#fff",
                          color:
                            project.verdict === "Halten" || project.verdict === "Aufbauen" ? "#fff" : "#1a1a1a",
                        }}
                      >
                        {project.verdict}
                      </span>
                    </div>
                    <span style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.5px" }}>{pct}%</span>
                  </div>

                  <div style={{ height: "3px", background: "#e0e0e0", width: "100%" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: "#1a1a1a", transition: "width 0.3s" }} />
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ padding: "0 16px 14px", borderTop: "1px solid #eee" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px", paddingTop: "12px" }}>
                      {[
                        { key: "cash", label: "Cashflow", w: "3x" },
                        { key: "time", label: "Zeit", w: "2x" },
                        { key: "skill", label: "Skill", w: "1.5x" },
                        { key: "scale", label: "Skala", w: "1x" },
                        { key: "fun", label: "Spaß", w: "1x" },
                      ].map((c) => (
                        <div key={c.key} style={{ textAlign: "center" }}>
                          <div style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.5px", color: "#888", marginBottom: "4px" }}>
                            {c.label} ({c.w})
                          </div>
                          <ScoreBar value={project.scores[c.key]} />
                        </div>
                      ))}
                    </div>
                    <p style={{ fontSize: "13px", color: "#555", marginTop: "12px", lineHeight: 1.5, marginBottom: 0 }}>
                      {project.note}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ marginTop: "1.5rem", padding: "16px", border: "2px solid #1a1a1a" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "10px" }}>
              Fazit
            </div>
            <div style={{ fontSize: "13px", lineHeight: 1.7 }}>
              <strong>Prio 1 — Nicht anfassen:</strong> Gen-Up + Blaulicht Finance. Laufen lassen, liefern.
              <br /><strong>Prio 2 — Voller Fokus:</strong> Nouis Nouis. In 8 Wochen zeigt sich, ob es ein Business wird.
              <br /><strong>Prio 3 — Bewusst pausiert:</strong> SHIFTY, KI-Consulting, Agentur. Jede Stunde hier fehlt bei Nouis Nouis.
              <br /><br />
              <span style={{ color: "#888" }}>Notgroschen auf 5.000€ aufbauen, bevor neue Investments. Thailand-Budget jetzt festlegen und separieren.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
