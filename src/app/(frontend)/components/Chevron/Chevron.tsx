type ChevronProps = {
  direction?: "right" | "down" | "up";
};

export default function Chevron({ direction = "right" }: ChevronProps) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none">
      <path
        d={{ right: "m9 6 6 6-6 6", down: "m6 9 6 6 6-6", up: "m6 15 6-6 6 6" }[direction]}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
