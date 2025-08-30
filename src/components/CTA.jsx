import React from "react";

export default function CTA(){
  return (
    <section className="py-12">
      <div className="p-8 bg-indigo-600 text-white rounded">
        <h3 className="text-xl font-bold">Ready to learn?</h3>
        <p className="mt-2">Join the free mini-course and get started with a growth mindset.</p>
        <div className="mt-4">
          <a href="#signup" className="inline-block bg-white text-indigo-600 px-5 py-2 rounded">Enroll Free</a>
        </div>
      </div>
    </section>
  );
}
