import React from "react";
import { Link } from "react-router-dom";

export default function ThankYou(){
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="p-8 bg-white rounded shadow text-center">
        <h2 className="text-2xl font-bold mb-4">Thanks! You're registered.</h2>
        <p className="mb-6">We'll email you course access and next steps.</p>
        <Link to="/" className="text-indigo-600">Back to course</Link>
      </div>
    </div>
  );
}
