import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="
        flex min-h-[70svh]
        flex-col items-center
        justify-center px-5
        text-center
      "
    >
      <span
        aria-hidden="true"
        className="
          font-['Space_Grotesk',sans-serif]
          text-[clamp(100px,20vw,240px)]
          font-bold leading-none
          tracking-[-0.08em]
          text-[#242424]
        "
      >
        404
      </span>

      <h1 className="mt-4 text-3xl font-medium text-white">
        Beyond the known.
      </h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-400">
        The page you are looking for does not exist
        or is currently unavailable.
      </p>

      <Link
        to="/"
        className="
          group mt-7 inline-flex
          items-center gap-3
          rounded-full bg-white
          px-5 py-3
          text-sm font-medium text-black
          transition-colors hover:bg-neutral-300
        "
      >
        Return to home

        <ArrowUpRight
          size={17}
          className="
            transition-transform
            group-hover:-translate-y-0.5
            group-hover:translate-x-0.5
            motion-reduce:transform-none
          "
        />
      </Link>
    </section>
  );
}