type ChevronProps = {
  direction?: "right" | "down";
};

export default function Chevron({ direction = "right" }: ChevronProps) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none">
      <path
        d={direction === "down" ? "m6 9 6 6 6-6" : "m9 6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
