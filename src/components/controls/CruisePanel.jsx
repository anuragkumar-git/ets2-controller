import React from "react";

export default function CruisePanel({ onPressDown, onPressUp }) {
  return (
    <div className="flex gap-1 h-12 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
      <button
        onPointerDown={() => onPressDown("cruise_down")}
        onPointerUp={() => onPressUp("cruise_down")}
        className="flex-1 bg-slate-900 active:bg-cyan-700 rounded-lg text-xs font-bold text-slate-400"
      >
        -
      </button>
      <button
        onPointerDown={() => onPressDown("adeptive_cruise")}
        onPointerUp={() => onPressUp("adeptive_cruise")}
        className="px-4 bg-cyan-700 active:bg-cyan-500 text-[10px] rounded-lg font-bold"
      >
        CRUISE
      </button>
      <button
        onPointerDown={() => onPressDown("cruise_up")}
        onPointerUp={() => onPressUp("cruise_up")}
        className="flex-1 bg-slate-900 active:bg-cyan-700 rounded-lg text-xs font-bold text-slate-400"
      >
        +
      </button>
    </div>
  );
}
