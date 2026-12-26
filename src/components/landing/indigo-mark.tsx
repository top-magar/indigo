import { cn } from "@/shared/utils";

export function IndigoMark({ className }: { className?: string }) {
  return (
    <span className={cn("il-mark", className)} aria-hidden>
      <svg viewBox="0 0 32 32" className="size-[18px]" fill="none">
        <path
          d="M16 2.4 18.35 13.65 29.6 16 18.35 18.35 16 29.6 13.65 18.35 2.4 16 13.65 13.65Z"
          fill="currentColor"
        />
        <path
          d="M16 7.2v17.6M7.2 16h17.6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.92"
        />
        <path
          d="M16 11.1 17.15 14.85 20.9 16 17.15 17.15 16 20.9 14.85 17.15 11.1 16 14.85 14.85Z"
          fill="currentColor"
          opacity="0.55"
        />
      </svg>
    </span>
  );
}

export function IndigoWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <IndigoMark />
      <span className="text-[15px] font-semibold tracking-[-0.045em]">Indigo</span>
    </span>
  );
}
