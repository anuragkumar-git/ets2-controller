import React from "react";

export default function EngineBreaking({ onPressDown, onPressUp }) {
  return (
    <div className="flex  h-12 w-full ">
      <button
        onPointerDown={() => onPressDown("hazard")}
        onPointerUp={() => onPressUp("hazard")}
        className="px-4 bg-red-900/30 border border-red-900/40  active:bg-red-600 text-[10px] rounded-lg font-bold"
      >
        <span>{"⚠️"}</span>
        {"HZD"}
      </button>
    </div>
  );
}
