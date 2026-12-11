export function ProjectPreviewVisual({
  id,
  name,
  image,
  className = "h-full w-full object-cover object-top",
}: {
  id: string;
  name: string;
  image?: string;
  className?: string;
}) {
  if (image) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={image}
        alt={`${name} preview`}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  if (id === "upi-fraud-detection") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-zinc-950 p-5 text-zinc-200 sm:p-6">
        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>TIGERGRAPH · GSQL</span>
          <span>7,048 TXNS</span>
        </div>
        <svg
          viewBox="0 0 260 95"
          className="mx-auto h-28 w-full max-w-[300px]"
          aria-hidden="true"
        >
          <g stroke="rgba(255,255,255,0.22)" strokeWidth="1.2">
            <line x1="45" y1="48" x2="105" y2="24" />
            <line x1="105" y1="24" x2="165" y2="48" />
            <line x1="165" y1="48" x2="105" y2="74" />
            <line x1="105" y1="74" x2="45" y2="48" />
            <line x1="165" y1="48" x2="220" y2="30" />
            <line x1="165" y1="48" x2="220" y2="68" />
          </g>
          <circle
            cx="45"
            cy="48"
            r="7"
            fill="#18181b"
            stroke="#e4e4e7"
            strokeWidth="1.5"
          />
          <circle
            cx="105"
            cy="24"
            r="6"
            fill="#18181b"
            stroke="#a1a1aa"
            strokeWidth="1.5"
          />
          <circle
            cx="165"
            cy="48"
            r="9"
            fill="#27272a"
            stroke="#f4f4f5"
            strokeWidth="1.8"
          />
          <circle
            cx="105"
            cy="74"
            r="6"
            fill="#18181b"
            stroke="#a1a1aa"
            strokeWidth="1.5"
          />
          <circle
            cx="220"
            cy="30"
            r="5"
            fill="#18181b"
            stroke="#71717a"
            strokeWidth="1.5"
          />
          <circle
            cx="220"
            cy="68"
            r="5"
            fill="#18181b"
            stroke="#71717a"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>Circular · Device · Velocity</span>
          <span className="font-mono text-zinc-300">Weighted Risk Score</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-zinc-950 p-6 text-sm text-zinc-400">
      {name}
    </div>
  );
}
