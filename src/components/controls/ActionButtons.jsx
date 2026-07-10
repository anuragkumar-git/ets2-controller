// import React from "react";

// export default function ActionButtons({ onPressDown, onPressUp }) {
//   return (
//     <div className="grid grid-cols-2 grid-rows-2 gap-3 flex-1">
//       <button
//         onPointerDown={() => onPressDown("trailer")}
//         onPointerUp={() => onPressUp("trailer")}
//         className="bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-amber-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center"
//       >
//         <span className="text-[10px] text-blue-300">TRAILER</span>[ T ]
//       </button>
//       <button
//         onPointerDown={() => onPressDown("hazard")}
//         onPointerUp={() => onPressUp("hazard")}
//         className="bg-red-900/30 border border-red-900/40 rounded-xl active:bg-red-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center text-red-400 active:text-white"
//       >
//         <span className="text-xl">⚠️</span>HAZARD
//       </button>
//       <button
//         onPointerDown={() => onPressDown("lane")}
//         onPointerUp={() => onPressUp("lane")}
//         className="bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-indigo-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center"
//       >
//         <span className="text-[10px] text-blue-300">LANE</span>ASSIST
//       </button>
//       <button
//         onPointerDown={() => onPressDown("enter")}
//         onPointerUp={() => onPressUp("enter")}
//         className="bg-blue-900 border border-blue-700 rounded-xl active:bg-blue-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center"
//       >
//         <span className="text-[10px] text-blue-300">WORLD</span>ENTER
//       </button>
//     </div>
//   );
// }
import React from "react";

export default function ActionButtons({
  onPressDown,
  onPressUp,
  compact = false,
  telemetry = null,
}) {
  return (
    <div className="flex-1 flex flex-col gap-3">
      {/* Buttons */}
      <div
        className={`grid gap-3 ${
          compact
            ? "grid-cols-4 grid-rows-1"
            : "grid-cols-2 grid-rows-2 flex-1"
        }`}
      >
        <button
          onPointerDown={() => onPressDown("trailer")}
          onPointerUp={() => onPressUp("trailer")}
          className="bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-amber-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center p-2"
        >
          <span className="text-[10px] text-blue-300">TRAILER</span>
          {compact ? "[T]" : "[ T ]"}
        </button>

        <button
          onPointerDown={() => onPressDown("hazard")}
          onPointerUp={() => onPressUp("hazard")}
          className="bg-red-900/30 border border-red-900/40 rounded-xl active:bg-red-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center text-red-400 active:text-white p-2"
        >
          <span>{compact ? "⚠" : "⚠️"}</span>
          {compact ? "HZD" : "HAZARD"}
        </button>

        <button
          onPointerDown={() => onPressDown("engine_start")}
          onPointerUp={() => onPressUp("engine_start")}
          className="bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-indigo-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center p-2"
        >
          <span className="text-[10px] text-blue-300">Engine</span>
          {compact ? "[E]" : "[ E ]"}
        </button>
{/* 
        <button
          onPointerDown={() => onPressDown("lane_assist")}
          onPointerUp={() => onPressUp("lane_assist")}
          className="bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-indigo-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center p-2"
        >
          <span className="text-[10px] text-blue-300">LANE</span>
          {compact ? "LKA" : "ASSIST"}
        </button> */}

        <button
          onPointerDown={() => onPressDown("enter")}
          onPointerUp={() => onPressUp("enter")}
          className="bg-blue-900 border border-blue-700 rounded-xl active:bg-blue-600 font-bold text-xs tracking-widest flex flex-col items-center justify-center p-2"
        >
          <span className="text-[10px] text-blue-300">WORLD</span>
          ENTER
        </button>
      </div>

      {/* Telemetry Debug */}
      {compact && telemetry && (
        <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 font-mono text-[10px] text-green-400 overflow-auto">
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            <div>Speed</div>
            <div>{telemetry.speed.toFixed(1)} km/h</div>

            <div>RPM</div>
            <div>{Math.round(telemetry.rpm)}</div>

            <div>Gear</div>
            <div>{telemetry.gear}</div>

            <div>Steering</div>
            <div>{telemetry.steering.toFixed(2)}</div>

            <div>Throttle</div>
            <div>{(telemetry.throttle * 100).toFixed(0)}%</div>

            <div>Brake</div>
            <div>{(telemetry.brake * 100).toFixed(0)}%</div>

            <div>Fuel</div>
            <div>{telemetry.fuel.toFixed(1)} L</div>

            <div>Cruise</div>
            <div>{telemetry.cruise ? "ON" : "OFF"}</div>

            <div>Lights</div>
            <div>{telemetry.lights ? "ON" : "OFF"}</div>

            <div>Left Ind</div>
            <div>{telemetry.left_indicator ? "ON" : "OFF"}</div>

            <div>Right Ind</div>
            <div>{telemetry.right_indicator ? "ON" : "OFF"}</div>
          </div>
        </div>
      )}
    </div>
  );
}