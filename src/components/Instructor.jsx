import React from "react";

const instructors = [
  { name: "Alex Mentor", title: "Lead Trader", bio: "10+ years experience in trading." },
  { name: "Jordan Coach", title: "Trading Psychologist", bio: "Works with retail & pro traders." },
];

export default function Instructor() {
  return (
    <section id="instructors" className="py-12">
      <h2 className="text-2xl font-bold mb-6">Instructors</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {instructors.map(i => (
          <div key={i.name} className="p-6 bg-white border rounded flex gap-4 items-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">Img</div>
            <div>
              <h3 className="font-semibold">{i.name}</h3>
              <p className="text-sm text-gray-600">{i.title}</p>
              <p className="text-sm mt-2">{i.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
