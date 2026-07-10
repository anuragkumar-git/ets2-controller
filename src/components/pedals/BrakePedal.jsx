import React from "react";

export default function BrakePedal({
  brakeTrackRef,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  visualBrake,
}) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[10px] text-slate-500 font-bold mb-1">BRAKE</span>
      <div
        ref={brakeTrackRef}
        onTouchStart={(e) => onTouchStart(e, "brake")}
        onTouchMove={(e) => onTouchMove(e, "brake")}
        onTouchEnd={(e) => onTouchEnd(e, "brake")}
        className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden shadow-inner"
      >
        <div
          style={{ height: `${visualBrake * 100}%` }}
          className="absolute bottom-0 left-0 right-0 bg-red-600/80 border-t-2 border-red-400"
        />
      </div>
    </div>
  );
}
