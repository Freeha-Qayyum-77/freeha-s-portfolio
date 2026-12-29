/** The quarter circle lines used in page corners. */
export function Rings({ className, corner }: { className?: string; corner: "bottom-left" | "bottom-right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 170 170" className={`pointer-events-none absolute w-28 sm:w-[170px] ${className ?? ""}`}>
      <g fill="none" stroke="currentColor" strokeWidth="9">
        {[45, 75, 105, 135].map((radius) => (
          <circle key={radius} cx={corner === "bottom-left" ? 0 : 170} cy="170" r={radius} />
        ))}
      </g>
    </svg>
  );
}
