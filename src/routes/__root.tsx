import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { AdminPanel } from "@/components/admin";
import { SiteProvider } from "@/lib/site-context";
import { company } from "@/content/site";
import appCss from "../styles.css?url";

const siteUrl = company.websiteUrl;
const ogImage = `${siteUrl}/media/logo.png`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Easvilson Business — Tecnologias e serviços" },
      {
        name: "description",
        content:
          "Easvilson – Tecnologias & Serviços: software, sites, aplicações, controlo de assiduidade, CCTV, cercas, portões e redes em Angola.",
      },
      { name: "theme-color", content: "#7AC943" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Easvilson Business" },
      { property: "og:title", content: "Easvilson Business — Tecnologias e serviços" },
      {
        property: "og:description",
        content:
          "Easvilson – Tecnologias & Serviços: software, sites, aplicações, controlo de assiduidade, CCTV, cercas, portões e redes em Angola.",
      },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: ogImage },
      { property: "og:image:secure_url", content: ogImage },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1400" },
      { property: "og:image:height", content: "285" },
      { property: "og:image:alt", content: "Easvilson Business" },
      { property: "og:locale", content: "pt_AO" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Easvilson Business — Tecnologias e serviços" },
      {
        name: "twitter:description",
        content:
          "Easvilson – Tecnologias & Serviços: software, sites, aplicações, controlo de assiduidade, CCTV, cercas, portões e redes em Angola.",
      },
      { name: "twitter:image", content: ogImage },
      { name: "twitter:image:alt", content: "Easvilson Business" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/media/logo.png" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "canonical", href: siteUrl },
    ],
  }),
  component: () => (
    <html lang="pt" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <SiteProvider>
            <Outlet />
            <AdminPanel />
          </SiteProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
