import React from "react";

export default function ControlButton({
  label,
  action,
  onPressDown,
  onPressUp,
  variant = "default",
  className = "",
  textClass = "",
}) {
  const variants = {
    default:
      "bg-slate-900 border border-slate-700 active:bg-slate-700 text-white",

    primary:
      "bg-cyan-900 border border-cyan-700 active:bg-cyan-600 text-cyan-100",

    danger:
      "bg-red-900/40 border border-red-700 active:bg-red-600 text-red-300 active:text-white",

    success:
      "bg-emerald-900/30 border border-emerald-700 active:bg-emerald-600 text-emerald-300 active:text-white",
  };

  return (
    <button
      onPointerDown={() => onPressDown(action)}
      onPointerUp={() => onPressUp(action)}
      onPointerLeave={() => onPressUp(action)}
      onPointerCancel={() => onPressUp(action)}
      className={`
        h-12
        rounded-lg
        font-bold
        text-xs
        tracking-wide
        transition-all
        select-none
        ${variants[variant]}
        ${className}
      `}
    >
      <span className={textClass}>{label}</span>
    </button>
  );
}