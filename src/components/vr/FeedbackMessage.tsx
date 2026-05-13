import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type FeedbackVariant = "info" | "success" | "warning" | "destructive";

const styles: Record<FeedbackVariant, string> = {
  info:
    "border-border bg-muted/60 text-muted-foreground [&_[data-strong]]:text-card-foreground",
  success:
    "border-success/35 bg-success/10 text-muted-foreground [&_[data-strong]]:text-success-foreground",
  warning:
    "border-warning/40 bg-warning/10 text-muted-foreground [&_[data-strong]]:text-warning-foreground",
  destructive:
    "border-destructive/35 bg-destructive/8 text-muted-foreground [&_[data-strong]]:text-destructive-foreground",
};

const Icons: Record<
  FeedbackVariant,
  typeof AlertCircle | typeof Info | typeof CheckCircle2
> = {
  info: Info,
  success: CheckCircle2,
  warning: AlertCircle,
  destructive: AlertCircle,
};

interface FeedbackMessageProps {
  variant: FeedbackVariant;
  title?: string;
  children: ReactNode;
  role?: "status" | "alert";
  className?: string;
}

export function FeedbackMessage({
  variant,
  title,
  children,
  role = variant === "destructive" || variant === "warning" ? "alert" : "status",
  className,
}: FeedbackMessageProps) {
  const Icon = Icons[variant];
  return (
    <div
      role={role}
      className={cn(
        "flex gap-3 rounded-xl border p-4 text-sm shadow-[inset_0_1px_1px_-1px_rgba(0,0,0,0.04)] motion-reduce:transition-none duration-150",
        styles[variant],
        className
      )}
    >
      <span className="mt-px shrink-0 text-current/80">
        <Icon className="size-[1.125rem]" strokeWidth={1.95} aria-hidden />
      </span>
      <div className="min-w-0 space-y-1 leading-relaxed">
        {title ? (
          <p className="font-medium text-current" data-strong>
            {title}
          </p>
        ) : null}
        <div className="text-[0.938rem] text-current">{children}</div>
      </div>
    </div>
  );
}
