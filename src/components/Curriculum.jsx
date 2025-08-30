import React from "react";

const sections = [
  { title: "Introduction & Mindset", bullets: ["Trading psychology basics", "Setting goals", "Journaling"] },
  { title: "Technical Setup", bullets: ["Platform basics", "Indicators & timeframes", "Risk management"] },
  { title: "Strategy Walkthrough", bullets: ["Entry signals", "Exit rules", "Position sizing"] },
];

export default function Curriculum() {
  return (
    <section id="curriculum" className="py-12">
      <h2 className="text-2xl font-bold mb-6">Curriculum</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {sections.map((s) => (
          <div key={s.title} className="p-6 border rounded shadow-sm bg-white">
            <h3 className="font-semibold mb-3">{s.title}</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              {s.bullets.map((b) => <li key={b}>• {b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
