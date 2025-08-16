
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-2xl font-bold group font-headline", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary group-hover:text-accent transition-colors"
      >
        <path
          d="M50 0L93.3 25V75L50 100L6.7 75V25L50 0Z"
          stroke="currentColor"
          strokeWidth="8"
        />
        <path
          d="M50 25L75.5 40V60L50 75L24.5 60V40L50 25Z"
          stroke="url(#gradient)"
          strokeWidth="6"
        />
         <defs>
          <linearGradient id="gradient" x1="50" y1="25" x2="50" y2="75" gradientUnits="userSpaceOnUse">
            <stop stopColor="hsl(var(--primary))"/>
            <stop offset="1" stopColor="hsl(var(--accent))"/>
          </linearGradient>
        </defs>
      </svg>
      <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
        EtherealTech
      </span>
    </Link>
  );
}
