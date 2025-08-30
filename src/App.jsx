import React from "react";
import { Routes, Route } from "react-router-dom";
import CoursePage from "./pages/CoursePage";
import ThankYou from "./pages/ThankYou";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CoursePage />} />
      <Route path="/thank-you" element={<ThankYou />} />
    </Routes>
  );
}
