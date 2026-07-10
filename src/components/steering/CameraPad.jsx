import React from "react";

export default function CameraPad({
  lookTrackRef,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
}) {
  return (
    <div className="h-16 bg-slate-900 rounded-xl border border-slate-700 flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-1 text-[9px] text-slate-500 font-bold tracking-widest z-10 pointer-events-none">
        CAMERA LOOK (SWIPE)
      </div>
      <div
        ref={lookTrackRef}
        onTouchStart={(e) => onTouchStart(e, "look")}
        onTouchMove={(e) => onTouchMove(e, "look")}
        onTouchEnd={(e) => onTouchEnd(e, "look")}
        className="w-full h-full bg-slate-800 relative"
      >
        <div className="absolute inset-y-0 left-1/2 w-0.5 bg-slate-600 pointer-events-none"></div>
      </div>
    </div>
  );
}
