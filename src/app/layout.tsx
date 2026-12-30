import type { Metadata, Viewport } from "next";
import { Figtree, Bricolage_Grotesque } from "next/font/google";
import { Effects } from "@/components/Effects";
import { Navbar } from "@/components/Navbar";
import { profile } from "@/data/content";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-body" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-head" });

const title = `${profile.name} | Business Development, Marketing & Technology`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.subheadline,
  alternates: { canonical: "/" },
  openGraph: { title, description: profile.subheadline, url: "/", siteName: profile.name, type: "website", images: [{ url: "/images/portrait-studio.png", width: 1122, height: 1402, alt: profile.name }] },
  twitter: { card: "summary_large_image", title, description: profile.subheadline, images: ["/images/portrait-studio.png"] },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F5F7F4" }, { media: "(prefers-color-scheme: dark)", color: "#07130F" }],
};

const jsonLd = [
  { "@context": "https://schema.org", "@type": "Person", name: profile.name, url: profile.url, image: `${profile.url}/images/portrait-formal.jpg`, email: profile.email, sameAs: [profile.github, profile.linkedin].filter(Boolean), alumniOf: "Southeast University", jobTitle: "Software Engineer" },
  { "@context": "https://schema.org", "@type": "WebSite", name: profile.name, url: profile.url },
];

// Runs before paint so the stored theme never flashes.
const themeScript = `try{var t=localStorage.theme;if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Navbar />
        {children}
        <footer className="border-t border-line py-8 text-sm text-muted">
          <div className="wrap flex flex-wrap justify-between gap-3">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <a href="#home" className="nav-link">Back to top</a>
          </div>
        </footer>
        <Effects />
      </body>
    </html>
  );
}
