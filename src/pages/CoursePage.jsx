import React, { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Curriculum from "../components/Curriculum";
import Instructor from "../components/Instructor";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import ModalVideo from "../components/ModalVideo";

export default function CoursePage() {
  const [videoOpen, setVideoOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero onWatch={() => setVideoOpen(true)} />
        <div className="container py-12">
          <Curriculum />
          <Instructor />
          <Testimonials />
          <CTA />
        </div>
      </main>
      <Footer />
      <ModalVideo open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
