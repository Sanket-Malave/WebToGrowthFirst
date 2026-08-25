import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: Props) {
  const styles = {
    primary:
      "bg-primary text-white shadow-[0_12px_30px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 hover:bg-[var(--primary-hover)]",
    secondary:
      "bg-transparent text-fg ring-1 ring-fg/15 hover:ring-primary/40 hover:bg-primary/5",
    ghost: "bg-transparent text-fg hover:bg-fg/5",
  } as const;

  const cls = cn(
    "btn-ripple inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200",
    styles[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} className={cls} rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
