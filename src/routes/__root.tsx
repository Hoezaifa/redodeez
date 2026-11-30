import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SITE_URL } from "@/data/site";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  useMatches,
  ScrollRestoration,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CartDrawer } from "@/components/site/CartDrawer";
import { DoomDropCoupon } from "@/components/site/DoomDropCoupon";
import { DoomsdayCollectionPopup } from "@/components/hero/DoomsdayCollectionPopup";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/structuredData";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display-xl text-foreground">404</h1>
        <p className="mt-4 label-mono text-muted-foreground">
          This page doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="bg-primary px-6 py-4 label-mono text-primary-foreground">
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="display-md">This page didn&apos;t load</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went wrong on our end. Try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-primary px-5 py-3 label-mono text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="border border-border-strong px-5 py-3 label-mono">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "facebook-domain-verification", content: "k1qf1ew926gw326xxehwtikcr29v6q" },
      { name: "p:domain_verify", content: "224a4bde89bf6ae8a33af0493a310072" },
      { name: "msvalidate.01", content: "D9F43483E8355D973E0F5F128B8D5845" },
      { title: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan" },
      {
        name: "description",
        content:
          "Oversized drop-shoulder tees, acid wash, hoodies, jerseys and tapestries. Upload your own artwork for custom printing. Designed & printed in Karachi, delivered nationwide.",
      },
      { name: "author", content: "Deez Prints" },
      {
        property: "og:title",
        content: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan",
      },
      {
        property: "og:description",
        content:
          "Oversized drop-shoulder tees, acid wash, hoodies, jerseys and tapestries. Upload your own artwork for custom printing. Designed & printed in Karachi, delivered nationwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Deez Prints" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan",
      },
      {
        name: "twitter:description",
        content:
          "Oversized drop-shoulder tees, acid wash, hoodies, jerseys and tapestries. Upload your own artwork for custom printing. Designed & printed in Karachi, delivered nationwide.",
      },
      {
        property: "og:image",
        content: `${SITE_URL}/og-image.jpg`,
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/jpeg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@deez_prints" },
      {
        name: "twitter:title",
        content: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan",
      },
      {
        name: "twitter:description",
        content:
          "Oversized drop-shoulder tees, acid wash, hoodies, jerseys and tapestries. Upload your own artwork for custom printing. Designed & printed in Karachi, delivered nationwide.",
      },
      {
        name: "twitter:image",
        content: `${SITE_URL}/og-image.jpg`,
      },
      {
        name: "twitter:image:alt",
        content: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan",
      },
      {
        property: "og:image:alt",
        content: "Deez Prints — Premium Streetwear & Custom Printing in Pakistan",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://res.cloudinary.com" },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=G-T9ZGB9XLM0",
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-T9ZGB9XLM0');`,
      },
      {
        type: "text/javascript",
        children: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "y4dx03y5ij");`,
      },
      {
        children: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2413761612783602');
fbq('track', 'PageView');`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <meta name="facebook-domain-verification" content="k1qf1ew926gw326xxehwtikcr29v6q" />
        <meta name="p:domain_verify" content="224a4bde89bf6ae8a33af0493a310072" />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2413761612783602&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:label-mono"
        >
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const matches = useMatches();

  const activeMatch = matches[matches.length - 1];
  const activePath = activeMatch?.pathname ?? location.pathname;

  const isHome = activeMatch ? activeMatch.id === "/" : location.pathname === "/";
  const isAdmin = activeMatch
    ? activeMatch.id === "/cocnballs" || activeMatch.id.startsWith("/cocnballs")
    : location.pathname.startsWith("/cocnballs");

  const prevPath = useRef(activePath);

  // Scroll-to-top and analytics route tracking after active route change
  useEffect(() => {
    if (prevPath.current !== activePath) {
      window.scrollTo(0, 0);
      prevPath.current = activePath;
      if (typeof window !== "undefined" && "gtag" in window && typeof (window as unknown as { gtag: Function }).gtag === "function") {
        (window as unknown as { gtag: Function }).gtag("config", "G-T9ZGB9XLM0", {
          page_path: activePath,
        });
      }
      if (typeof window !== "undefined" && "fbq" in window && typeof (window as unknown as { fbq: Function }).fbq === "function") {
        (window as unknown as { fbq: Function }).fbq("track", "PageView");
      }
    }
  }, [activePath]);

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <ScrollRestoration />
        {!isAdmin && <JsonLd data={organizationSchema()} />}
        {!isAdmin && <JsonLd data={websiteSchema()} />}
        {!isAdmin && <Header />}
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <main id="main-content" className={isAdmin ? "" : "min-h-screen overflow-x-hidden"}>
          <Outlet />
        </main>
        {!isAdmin && <Footer />}
        {!isAdmin && <CartDrawer />}
        {!isAdmin && <DoomDropCoupon />}
        {!isAdmin && <DoomsdayCollectionPopup />}
      </CartProvider>
    </QueryClientProvider>
  );
}

