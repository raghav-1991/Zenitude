"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
    centered?: boolean;
    dark?: boolean;
}

const Section = forwardRef<HTMLElement, SectionProps>(
    (
        {
            className,
            eyebrow,
            title,
            subtitle,
            centered = true,
            dark = false,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <section
                ref={ref}
                className={cn(
                    "py-20 md:py-28 relative overflow-hidden",
                    dark && "bg-background-secondary",
                    className
                )}
                {...props}
            >
                <div className="container-custom relative z-10">
                    {(eyebrow || title || subtitle) && (
                        <div
                            className={cn(
                                "mb-12 md:mb-16",
                                centered && "text-center"
                            )}
                        >
                            {eyebrow && (
                                <span className="inline-block text-sm font-semibold uppercase tracking-widest text-primary mb-4">
                                    {eyebrow}
                                </span>
                            )}
                            {title && (
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                                    {title}
                                </h2>
                            )}
                            {subtitle && (
                                <p
                                    className={cn(
                                        "text-lg md:text-xl text-foreground-muted max-w-3xl",
                                        centered && "mx-auto"
                                    )}
                                >
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    )}
                    {children}
                </div>
            </section>
        );
    }
);

Section.displayName = "Section";

export { Section };
