import React from "react";

export default function TopBar({ onPressUp, onPressDown }) {
  return (
    <>
      {/* Top Bar - Telemetry & Indicators */}
      {/* <div className="grid grid-cols-6 gap-3 mb-3"> */}
      <div className="grid grid-cols-5 gap-3 mb-3">
        <div className="col-span-2 flex gap-2 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
          <button
            onPointerDown={() => onPressDown("menu")}
            onPointerUp={() => onPressUp("menu")}
            className="flex-1 bg-slate-900 active:bg-amber-600 rounded-lg text-[10px] font-bold"
          >
            ESC
          </button>
          <button
            onPointerDown={() => onPressDown("menu")}
            onPointerUp={() => onPressUp("menu")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            F1 Hold
          </button>
          <button
            onPointerDown={() => onPressDown("side_mirrors")}
            onPointerUp={() => onPressUp("side_mirrors")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            F2
          </button>
          <button
            onPointerDown={() => onPressDown("services")}
            onPointerUp={() => onPressUp("services")}
            className="flex-1 h-10 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            F7
          </button>
        </div>
        <div className="col-span-3 flex gap-2 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
          <button
            onPointerDown={() => onPressDown("wipers")}
            onPointerUp={() => onPressUp("wipers")}
            className="flex-1 bg-slate-900 active:bg-indigo-600 text-[10px] font-bold  p-1 rounded-xl"
          >
            Wiper
          </button>
          <button
            onPointerDown={() => onPressDown("lights_low")}
            onPointerUp={() => onPressUp("lights_low")}
            className="flex-1 bg-slate-900 active:bg-amber-600 rounded-lg text-[10px] font-bold"
          >
            LBeam
          </button>
          <button
            onPointerDown={() => onPressDown("lights_high")}
            onPointerUp={() => onPressUp("lights_high")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            HBeam
          </button>
          <button
            onPointerDown={() => onPressDown("horn")}
            onPointerUp={() => onPressUp("horn")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            Horn
          </button>
        </div>
        {/* <div className="col-span-1 flex gap-2 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
          <button
            onPointerDown={() => onPressDown("engine_start")}
            onPointerUp={() => onPressUp("engine_start")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            Engine St/Sp
          </button>
        </div> */}
      </div>
    </>
  );
}
