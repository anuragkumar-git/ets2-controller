import React from "react";

export default function Retarder({ onPressDown, onPressUp }) {
  return (
    <div className="flex gap-1 h-12 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
      <button
        onPointerDown={() => onPressDown("retarder_down")}
        onPointerUp={() => onPressUp("retarder_down")}
        className="flex-1 bg-slate-900 active:bg-cyan-700 rounded-lg text-xs font-bold text-slate-400"
      >
        -
      </button>
      <button
        className="px-4 bg-cyan-700  text-[10px] rounded-lg font-bold read-only:"
      >
        RET
      </button>
      <button
        onPointerDown={() => onPressDown("retarder_up")}
        onPointerUp={() => onPressUp("retarder_up")}
        className="flex-1 bg-slate-900 active:bg-cyan-700 rounded-lg text-xs font-bold text-slate-400"
      >
        +
      </button>
    </div>
  );
}
