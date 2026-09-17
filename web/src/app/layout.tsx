import type { Metadata } from "next";
import "../styles/globals.css";

const SITE_NAME = "RemovBGG";
const SITE_URL = "https://removebgg.com";
const SITE_DESCRIPTION =
  "Remove image backgrounds online in seconds — 100% free, automatic, and high quality. RemovBGG uses AI to instantly erase backgrounds from portraits, product photos, ID cards, logos, and more. No signup required. Download transparent PNG instantly.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RemovBGG — Free AI Background Remover Online | removebgg.com",
    template: "%s | RemovBGG",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "removbgg", "removebgg", "removebgg.com", "remov bgg",
    "remove background", "remove image background", "background remover",
    "background removal", "remove bg", "remove background free",
    "free background remover", "online background remover",
    "automatic background remover", "AI background remover",
    "remove photo background", "remove background from photo",
    "remove background from image", "portrait background remover",
    "product photo background remover", "logo background remover",
    "id photo background remover", "profile picture background remover",
    "transparent background", "transparent PNG", "PNG background remover",
    "make background transparent", "image cutout", "photo cutout",
    "ecommerce product photo editor", "background eraser",
    "background eraser online", "photo background editor",
    "remove white background", "change background", "replace background",
    "remove bg alternative", "removebg alternative", "free remove bg",
    "best background remover", "background remover no watermark",
    "background remover free download", "photo editor online free",
  ],
  authors: [{ name: "RemovBGG", url: SITE_URL }],
  creator: "RemovBGG",
  publisher: "RemovBGG",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "RemovBGG — Free AI Background Remover Online",
    description:
      "Remove image backgrounds instantly with AI. 100% free, no signup needed. Perfect for portraits, product photos, logos & more. Download transparent PNG in seconds.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RemovBGG — Free AI Background Remover",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@removebgg",
    creator: "@removebgg",
    title: "RemovBGG — Free AI Background Remover Online",
    description:
      "Remove image backgrounds instantly with AI. 100% free, no signup. Download transparent PNG in seconds.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [{ url: "/icon.jpg", type: "image/jpeg" }],
    apple: "/icon.jpg",
    shortcut: "/icon.jpg",
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: SITE_URL,
  },
  category: "technology",
  other: {
    "application-name": "RemovBGG",
    "msapplication-TileColor": "#7C3AED",
    "theme-color": "#7C3AED",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "RemovBGG",
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#webapp`,
        name: "RemovBGG",
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web Browser",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free background removal — no account required",
        },
        featureList: [
          "AI-powered background removal",
          "100% free to use",
          "No signup or account required",
          "Download transparent PNG",
          "Supports portraits, products, logos",
          "Custom background color",
          "Before/after comparison slider",
          "Works in browser — no software install",
        ],
        screenshot: `${SITE_URL}/og-image.jpg`,
        creator: { "@type": "Organization", name: "RemovBGG", url: SITE_URL },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "RemovBGG",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.jpg`,
          width: 512,
          height: 512,
        },
        description:
          "RemovBGG is a free AI-powered background removal tool. Remove backgrounds from any image instantly with no signup required.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is RemovBGG free to use?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, RemovBGG is 100% free. No account or credit card required. Upload and download instantly.",
            },
          },
          {
            "@type": "Question",
            name: "How does RemovBGG remove backgrounds?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "RemovBGG uses advanced AI models running in your browser. All processing is local — your images never leave your device.",
            },
          },
          {
            "@type": "Question",
            name: "What image formats does RemovBGG support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "RemovBGG supports JPG, JPEG, PNG, and WebP. Results are downloaded as transparent PNG.",
            },
          },
          {
            "@type": "Question",
            name: "Is my image data safe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. All processing happens locally in your browser. Your photos are never uploaded to any server.",
            },
          },
          {
            "@type": "Question",
            name: "Can I use RemovBGG for commercial product photos?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! RemovBGG is ideal for ecommerce, marketing, social media, ID photos, and professional use. Free with no watermarks.",
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "How to Remove Image Background with RemovBGG",
        description: "Remove the background from any image in 3 easy steps.",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Upload Your Image",
            text: "Click Upload or drag and drop your JPG, PNG, or WebP image.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "AI Removes the Background",
            text: "RemovBGG AI automatically detects the subject and removes the background in seconds.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Download Transparent PNG",
            text: "Preview with before/after slider, add a custom background if needed, then download for free.",
          },
        ],
        totalTime: "PT5S",
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('removbgg-theme');if(s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="canonical" href={SITE_URL} />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#7C3AED" />
        <meta name="msapplication-TileColor" content="#7C3AED" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-purple-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
