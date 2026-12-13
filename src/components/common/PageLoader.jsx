export default function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="
        flex min-h-[60svh]
        items-center justify-center
        bg-[#090909]
      "
    >
      <div className="flex flex-col items-center gap-3">
        <span
          className="
            font-['Space_Grotesk',sans-serif]
            text-xl font-bold
            tracking-[-0.06em]
            text-white
            animate-pulse
            motion-reduce:animate-none
          "
        >
          AETOSMIC
        </span>

        <span className="text-xs tracking-widest text-neutral-500">
          Loading
        </span>
      </div>
    </div>
  );
}