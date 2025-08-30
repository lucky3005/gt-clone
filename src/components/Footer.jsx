import React from "react";

export default function Footer(){
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container py-8 flex justify-between">
        <div>
          <strong>GetTogether Clone</strong>
          <div className="text-sm text-gray-600">© {new Date().getFullYear()}</div>
        </div>
        <div className="text-sm text-gray-600">Privacy • Terms • Contact</div>
      </div>
    </footer>
  );
}
