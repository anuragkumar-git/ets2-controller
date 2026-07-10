import React from "react";

export default function GasPedal({
  gasTrackRef,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  visualGas,
}) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[10px] text-slate-500 font-bold mb-1">ACCEL</span>
      <div
        ref={gasTrackRef}
        onTouchStart={(e) => onTouchStart(e, "gas")}
        onTouchMove={(e) => onTouchMove(e, "gas")}
        onTouchEnd={(e) => onTouchEnd(e, "gas")}
        className="w-full flex-1 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden shadow-inner"
      >
        <div
          style={{ height: `${visualGas * 100}%` }}
          className="absolute bottom-0 left-0 right-0 bg-emerald-600/80   border-t-2 border-emerald-400"
        />
      </div>
    </div>
  );
}
