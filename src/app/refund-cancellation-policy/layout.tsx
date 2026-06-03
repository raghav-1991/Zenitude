import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
    title: "Refund & Cancellation Policy",
    description:
        "Refund eligibility, cancellation windows, subscription rules, and billing practices for Zenitude enterprise products and services.",
    path: "/refund-cancellation-policy",
    keywords: ["Zenitude refunds", "cancellation policy", "enterprise billing policy"],
});

export default function RefundCancellationPolicyLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
