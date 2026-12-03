import React, { useEffect, useState } from "react";

interface SpotlightLayoutProps {
  children: React.ReactNode;
}

/**
 * Shared page shell replicating the slate-900 canvas and cursor-following
 * radial spotlight effect.
 */
export const SpotlightLayout: React.FC<SpotlightLayoutProps> = ({ children }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="group/spotlight relative min-h-screen bg-slate-900 text-slate-400">
      <div
        className="pointer-events-none fixed inset-0 z-30 transition duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
        }}
        aria-hidden="true"
      />
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
        {children}
      </div>
    </div>
  );
};
