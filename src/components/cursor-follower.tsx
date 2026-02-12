"use client";

import { useState, useEffect } from "react";

export default function CursorFollower() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) =>
      setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div
      className="fixed w-60 h-60 rounded-full pointer-events-none z-1"
      style={{
        left: mousePos.x - 120,
        top: mousePos.y - 120,
        background: "radial-gradient(circle, #00FF8808, transparent 70%)",
        transition: "left 0.5s ease-out, top 0.5s ease-out",
      }}
    />
  );
}
