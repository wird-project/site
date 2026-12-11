import { markPaths, markViewBox } from './mark';

export default function WirdMark({ className = '' }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-[22%] bg-linear-to-b from-[#FAEBD2] to-[#E6D7BE] text-[#372D24] dark:from-[#4A4338] dark:to-[#3A3328] dark:text-[#F8EBDA] ${className}`}>
      <svg viewBox={markViewBox} fill="currentColor" aria-hidden="true" className="w-[58%]">
        {markPaths.map((d) => <path key={d} d={d} />)}
      </svg>
    </span>
  );
}
