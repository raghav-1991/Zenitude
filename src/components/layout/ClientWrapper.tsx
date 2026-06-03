"use client";

import { SplashScreen } from "@/components/ui";

interface ClientWrapperProps {
    children: React.ReactNode;
}

export function ClientWrapper({ children }: ClientWrapperProps) {
    return (
        <>
            <SplashScreen />
            {children}
        </>
    );
}
