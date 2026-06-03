import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar, Footer, ClientWrapper } from "@/components/layout";
import { GlobalBackground } from "@/components/ui";
import { GlobalJsonLd } from "@/components/seo/GlobalJsonLd";
import { siteUrl } from "@/lib/site";
import { DEFAULT_DESCRIPTION, SITE_BRAND, SITE_TAGLINE, siteVerification } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Viewport configuration (exported separately in Next.js 14+)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
    { media: "(prefers-color-scheme: light)", color: "#121212" },
  ],
};

const verification = siteVerification();

export const metadata: Metadata = {
  // Base metadata
  metadataBase: new URL(siteUrl),
  title: {
  default: "Enterprise AI Solutions for Industry | Industrial AI Platform - Zenitude",
  template: `%s | ${SITE_BRAND}`,
},

  description: DEFAULT_DESCRIPTION,
  ...(verification ? { verification } : {}),
  keywords: [
    // Core Brand
    "AI",
    "Immersive Intelligence",
    "VizeOne",
    "VizeEST",
    "Zenitude",
    
    // VizeOne - OEM & After-Sales
    "OEM Software",
    "Product Documentation",
    "Installation Workflows",
    "Troubleshooting Guide",
    "AR Guidance",
    "After-Sales Excellence",
    "After-Sales Service",
    "Field Service Management",
    "Interactive Manuals",
    "AR Manuals",
    "Guided Workflows",
    "Remote Assistance",
    "Technician Training",
    "Equipment Installation",
    "Maintenance Workflows",
    
    // VizeEST - Estimation
    "Estimation Software",
    "AI-Powered Estimation",
    "Construction Estimation",
    "Steel Fabrication",
    "Takeoff Automation",
    "Bid Management",
    "Pre-Construction",
    
    // Industries
    "Industrial OEMs",
    "Manufacturing",
    "Construction",
    "EPC",
    "HVAC",
    "MEP",
    
    // Technology
    "Augmented Reality",
    "Industrial AI",
    "Digital Transformation",
    "Enterprise AI Solutions",

    // Digital Twin
    "Digital Twin",
    "Digital Twin Platform",
    "IoT Integration",
    "Predictive Maintenance",
    "Real-Time Monitoring",
    "3D Visualization",
    "Simulation Engine",
    "Structural Health Monitoring",

    // Robotics
    "Autonomous mobile robot",
    "Collaborative robot",
    "Warehouse automation",
    "Machine tending",
    "Hospital delivery robot",
    "Retail automation",
  ],

  // Authors & Creator
  authors: [{ name: SITE_BRAND, url: siteUrl }],
  creator: SITE_BRAND,
  publisher: SITE_BRAND,

  // Robots & Indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
                 
  // Canonical URL
  alternates: {
    canonical: siteUrl,
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_BRAND,
    title: `${SITE_BRAND} | ${SITE_TAGLINE}`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_BRAND} — ${SITE_TAGLINE}`,
        type: "image/png",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    site: "@zenitudeai",
    creator: "@zenitudeai",
    title: `${SITE_BRAND} | ${SITE_TAGLINE}`,
    description: DEFAULT_DESCRIPTION,
    images: ["/twitter-image.png"],
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },

  // Manifest
  manifest: "/manifest.json",

  // App-specific
  applicationName: SITE_BRAND,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Category
  category: "technology",

  // Classification
  classification: "Enterprise AI Software",

  // Other metadata
  other: {
    "msapplication-TileColor": "#121212",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": SITE_BRAND,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <GlobalJsonLd />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ClientWrapper>
          <GlobalBackground />
          <div className="relative z-10">
            <Navbar />
            <main>{children}</main>
            <Footer />
            {/* 🔵 Floating Contact Us Button */}
                <a
                  href="/contact"
                  className="
                    fixed
                    bottom-6
                    right-6
                    z-50
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-full
                    bg-[#4db9bd]
                    text-black
                    shadow-lg
                    hover:scale-105
                    transition
                  "
                >
                  
                  <span className="hidden sm:block font-medium">
                    Contact Us
                  </span>
                </a>

          </div>
        </ClientWrapper>
      </body>
    </html>
  );
}
