"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost" | "vizeone" | "vizeest";
    size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        const baseStyles =
            "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none";

        const variants = {
            primary:
                "bg-gradient-to-r from-primary to-primary-light text-background hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0",
            secondary:
                "bg-gradient-to-r from-secondary to-secondary-light text-white hover:shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5 active:translate-y-0",
            outline:
                "border-2 border-primary text-primary hover:bg-primary hover:text-background",
            ghost:
                "text-foreground-muted hover:text-foreground hover:bg-background-secondary",
            vizeone:
                "bg-gradient-to-r from-vizeone to-vizeone-light text-background hover:shadow-lg hover:shadow-vizeone/30 hover:-translate-y-0.5",
            vizeest:
                "bg-gradient-to-r from-vizeest to-vizeest-light text-white hover:shadow-lg hover:shadow-vizeest/30 hover:-translate-y-0.5",
        };

        const sizes = {
            sm: "text-sm px-4 py-2 gap-1.5",
            md: "text-base px-6 py-3 gap-2",
            lg: "text-lg px-8 py-4 gap-2.5",
        };

        return (
            <button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            >
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";

export { Button };
