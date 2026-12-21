import { markPaths, markViewBox } from './mark';

export default function WirdMark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-[22%] bg-linear-to-b from-[#A68B5E] to-[#6E5A39] text-white dark:from-[#3D3426] dark:to-[#29231A] dark:text-[#C2A777] ${className}`}>
      <svg viewBox={markViewBox} fill="currentColor" aria-hidden="true" className="w-[58%]">
        {markPaths.map((d) => <path key={d} d={d} />)}
      </svg>
    </span>
  );
}
