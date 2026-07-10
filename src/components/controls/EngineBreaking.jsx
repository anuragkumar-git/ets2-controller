import React from "react";

export default function EngineBreaking({ onPressDown, onPressUp }) {
  return (
    <div className="flex  h-12 w-full ">
      <button
        onPointerDown={() => onPressDown("hazard")}
        onPointerUp={() => onPressUp("hazard")}
        className="px-4  bg-slate-900 active:bg-cyan-700 border border-blue-950 text-[10px] rounded-lg font-bold"
      >
        Eng Br Hold
      </button>
    </div>
  );
}
