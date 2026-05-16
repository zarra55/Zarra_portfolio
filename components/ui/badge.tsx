import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "secondary" | "outline";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function badgeVariants({ variant = "default" }: Pick<BadgeProps, "variant"> = {}) {
  const variants: Record<BadgeVariant, string> = {
    default: "border-transparent bg-primary/15 text-primary-foreground",
    secondary: "border-transparent bg-secondary text-secondary-foreground",
    outline: "text-foreground border-border bg-transparent",
  };

  return cn(
    "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-colors",
    variants[variant]
  );
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  )
);
Badge.displayName = "Badge";

export { Badge };
