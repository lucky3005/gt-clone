import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Hero({ onWatch }) {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      await axios.post("/api/lead", { email });
      navigate("/thank-you");
    } catch (err) {
      alert("Submission failed. You can check console.");
      console.error(err);
    }
  }

  return (
    <section className="bg-gradient-to-r from-indigo-50 to-white py-20">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl font-extrabold mb-4">Trading Fundamentals — Free Mini Course</h1>
          <p className="text-gray-600 mb-6">Short description about the course, what students will learn, and outcomes. Use original text here.</p>

          <form onSubmit={submit} id="signup" className="flex flex-col sm:flex-row gap-3">
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Your email"
              className="p-3 border rounded flex-1"
            />
            <button className="bg-indigo-600 text-white px-6 py-3 rounded">Get Access</button>
          </form>

          <div className="mt-4 flex items-center gap-4">
            <button onClick={onWatch} className="underline text-indigo-600">Watch Preview</button>
            <span className="text-sm text-gray-500">• 3 lessons • 1h total • Free</span>
          </div>
        </div>

        <div>
          <img src="/src/assets/hero.jpg" alt="hero" className="rounded shadow" />
        </div>
      </div>
    </section>
  );
}
