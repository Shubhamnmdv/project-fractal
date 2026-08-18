import type { ReactNode } from "react";

interface CardProps {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Card({ title, action, children, className = "" }: CardProps) {
  return (
    <section className={`rounded-lg border border-hairline bg-card p-5 ${className}`}>
      <header className="mb-4 flex items-start justify-between gap-3">
        <h2 className="text-sm font-semibold text-primary">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}
