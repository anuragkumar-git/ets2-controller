import React from "react";

export default function SteeringWheel({
  wheelRef,
  inputSteering,
  telemetrySteering,
  useTelemetry,
  visualSteer,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
}) {
  const displayAngle = useTelemetry ? telemetrySteering * 450 : inputSteering;

  return (
    // <div className="flex flex-col items-center justify-center bg-slate-900/40 border border-slate-900 rounded-2xl p-4 relative">
    <div className="flex flex-col items-center justify-center rounded-2xl p-4 relative">
      {/* <div className="absolute top-2 text-xs text-slate-500 font-bold tracking-widest">
        STEERING
      </div> */}
      <div
        ref={wheelRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        className="w-55 h-48 rounded-full border-12 border-slate-800 bg-slate-950 flex items-center justify-center relative shadow-[inset_0_4px_20px_rgba(0,0,0,0.8)]"
      >
        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center shadow-lg border border-slate-700 text-xl font-mono text-emerald-400 font-bold z-10">
          {visualSteer.toFixed(0)}°
        </div>
        <div
          className="absolute inset-0 rounded-full"
          style={{ transform: `rotate(${visualSteer}deg)` }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-4 h-8 bg-emerald-400 rounded-sm shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
        
        </div>
      </div>
    </div>
  );
}
