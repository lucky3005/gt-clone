import React from "react";

const items = [
  { text: "Made me consistent—practical and clear.", name: "Harpreet" },
  { text: "Good entry-level course, actionable steps.", name: "Sana" },
];

export default function Testimonials(){
  return (
    <section id="testimonials" className="py-12">
      <h2 className="text-2xl font-bold mb-6">Student Reviews</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {items.map((t,idx)=>(
          <blockquote key={idx} className="p-6 bg-white border rounded">
            <p className="text-gray-700">“{t.text}”</p>
            <footer className="mt-3 text-sm text-gray-500">— {t.name}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
