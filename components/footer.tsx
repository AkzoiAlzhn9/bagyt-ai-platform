import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="text-xl font-semibold text-foreground">
              Bagyt AI
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Giving students the right direction to academic opportunities.
              Fair access to competitions, personalized AI recommendations, and
              clear guidance based on your real level and interests.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Platform</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/competitions"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Competitions
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-recommendation"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  AI Recommendation
                </Link>
              </li>
              <li>
                <Link
                  href="/add-event"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Add Event
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-muted-foreground">
            Bagyt AI - Helping students across Kazakhstan find their academic
            direction.
          </p>
        </div>
      </div>
    </footer>
  );
}
