import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";

import { Logo } from "@/components/marketing/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="app-ground auth-view">
      <div className="auth-grid">
        <div className="auth-intro">
          <Link href="/" className="press inline-flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
            <Logo size={36} />
            Duelistt
          </Link>
          <p>Your daily<br/><em>follow-up list.</em></p>
        </div>
        <div className="auth-panel">{children}</div>
      </div>

      {/*
        /login and /signup are the far end of the acquisition funnel, so they
        are measured alongside the landing page: a visit to /signup against a
        visit to / is the conversion rate.

        Still deliberately not in the root layout. Everything past this point
        is signed in, and that behaviour is already in the touches table.

        Pageviews only. Custom events (a CTA click, a completed signup) are a
        Pro feature, and this project is on Hobby -- so the conversion rate is
        read as /signup views against / views, not as a tracked funnel. Do not
        add track() calls here expecting them to record.
      */}
      <Analytics />
    </main>
  );
}
