import type React from "react"
import { cn } from "@/lib/utils"
import { forwardRef } from "react"

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("glass-card rounded-lg p-6 transition-all duration-200 hover:shadow-xl", className)}
    {...props}
  />
))
GlassCard.displayName = "GlassCard"

export { GlassCard }
