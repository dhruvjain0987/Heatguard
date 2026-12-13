import React from "react";
import { ShieldAlert } from "lucide-react";

export default function RiskPanel({ risk }) {
  if (!risk) return null;

  const levelClass = risk.level.toLowerCase();

  return (
    <section className={`risk-panel ${levelClass}`}>
      <div className="risk-heading">
        <div>
          <p className="eyebrow">CURRENT HEAT RISK</p>
          <h2>{risk.level} risk</h2>
        </div>
        <ShieldAlert size={30} />
      </div>

      <div className="risk-score">
        <strong>{risk.score}</strong>
        <span>/ 100</span>
      </div>

      <div className="score-track">
        <div style={{ width: `${risk.score}%` }} />
      </div>

      <p>{risk.advice}</p>
      <small>Educational estimate only — not an official WBGT or medical assessment.</small>
    </section>
  );
}
