import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="AB RAFEY SYSTEM, go to home page"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="34" height="34" rx="6" fill="#0F172A" />
        <path d="M8 24.5 13 9.5h3l5 15h-3l-.9-3H12l-.9 3H8Z" fill="#FFFFFF" />
        <path d="M12.8 19h3.4L14.5 13.7 12.8 19Z" fill="#0369A1" />
        <path d="M21 9.5h4.3c2.1 0 3.2 1.1 3.2 2.8 0 1.2-.6 2-1.6 2.4 1.3.4 2.1 1.4 2.1 2.9 0 2.1-1.5 3.4-4 3.4H21v-11.5Zm4 4.4c.8 0 1.2-.4 1.2-1.1s-.4-1.1-1.2-1.1h-1.3v2.2H25Zm.2 4.6c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2h-1.5v2.4H25.2Z" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-bold tracking-tight text-slate-900">
          AB RAFEY SYSTEM
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-steel">
          SMC-Private Limited
        </span>
      </span>
    </Link>
  );
}
