import { Outlet, ScrollRestoration } from "react-router-dom";
import { FloatingWhatsAppButton } from "./floating-whatsapp-button";

import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-ink-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
      <ScrollRestoration />
    </div>
  );
}