import React from "react";

export default function BottomBar({ onPressUp, onPressDown }) {
  return (
    <>
      {/* Top Bar - Telemetry & Indicators */}
      {/* <div className="grid grid-cols-5 gap-3 my-3 text-[10px]"> */}
      <div className="grid grid-cols-3 gap-3 my-3 text-[10px]">
         <div className="col-span-1 flex gap-2 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
          <button
            onPointerDown={() => onPressDown("lift_axle")}
            onPointerUp={() => onPressUp("lift_axle")}
            className="flex-1 bg-slate-900 active:bg-indigo-600 rounded-lg text-[10px] font-bold"
          >
            Lift axle
          </button>
          <button
            onPointerDown={() => onPressDown("diff_lock")}
            onPointerUp={() => onPressUp("diff_lock")}
            className="flex-1 bg-slate-900 active:bg-amber-600 rounded-lg text-[10px] font-bold"
          >
            diff lock
          </button>
          <button
            onPointerDown={() => onPressDown("parking_brake")}
            onPointerUp={() => onPressUp("parking_brake")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            Parking break
          </button>
        </div>
        <div className="col-span-1 flex gap-2">
          <button
            onPointerDown={() => onPressDown("map")}
            onPointerUp={() => onPressUp("map")}
            className="flex-1 h-12 bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-emerald-600  font-bold "
          >
            map
          </button>
          {/* <button
            onPointerDown={() => onPressDown("beacon")}
            onPointerUp={() => onPressUp("beacon")}
            className="flex-1 h-12 bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-emerald-600   font-bold"
          >
            beacon
          </button> */}
        </div>
     
        {/* <div className="col-span-1 flex gap-2 bg-[#0a192f]/60 border border-blue-950 p-1 rounded-xl">
          <button
            onPointerDown={() => onPressDown("interior_camera")}
            onPointerUp={() => onPressUp("interior_camera")}
            className="flex-1 bg-slate-900 active:bg-indigo-600 rounded-lg text-[10px] font-bold"
          >
            C1
          </button>
          <button
            onPointerDown={() => onPressDown("chasing_camera")}
            onPointerUp={() => onPressUp("chasing_camera")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            C2
          </button>
          <button
            onPointerDown={() => onPressDown("top_down_camera")}
            onPointerUp={() => onPressUp("top_down_camera")}
            className="flex-1 bg-slate-900 active:bg-blue-600 rounded-lg text-[10px] font-bold"
          >
            C3
          </button>
        </div> */}
          <div className="col-span-1 flex gap-2">
          <button
            onPointerDown={() => onPressDown("left_indicator")}
            onPointerUp={() => onPressUp("left_indicator")}
            className="flex-1 h-12 bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-emerald-600 text-xl font-bold"
          >
            ⇦
          </button>
          <button
            onPointerDown={() => onPressDown("right_indicator")}
            onPointerUp={() => onPressUp("right_indicator")}
            className="flex-1 h-12 bg-[#0a192f] border border-blue-900/40 rounded-xl active:bg-emerald-600 text-xl font-bold"
          >
            ⇨
          </button>
        </div>
      </div>
    </>
  );
}
