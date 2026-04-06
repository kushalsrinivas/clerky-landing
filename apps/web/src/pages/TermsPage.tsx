import { Link } from "react-router-dom"

const MOCKUP = "/promo/apple-iphone-15-black-mockup"

const PROMO_GALLERY = [
  {
    src: `${MOCKUP}/ss-dashboard-watchlist-portrait.png`,
    alt: "Cleriko case board and watchlist",
  },
  {
    src: `${MOCKUP}/ss-clerk-dashboard-portrait.png`,
    alt: "Shared workspace in Cleriko",
  },
  {
    src: `${MOCKUP}/ss-payment1-portrait.png`,
    alt: "Escrow payment flow",
  },
  {
    src: `${MOCKUP}/ss-select-service-portrait.png`,
    alt: "Posting a task",
  },
] as const

export function TermsPage() {
  return (
    <div className="relative min-h-screen bg-[#070A12] font-['DM_Sans',sans-serif] text-white antialiased">
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.06] bg-[#070A12]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/promo/logo.png"
              alt="Cleriko"
              className="h-7 w-auto opacity-80 brightness-0 invert"
            />
            <span className="font-['Playfair_Display',serif] text-xl font-bold tracking-tight">
              Cleriko<span className="text-blue-400">.</span>
            </span>
          </Link>
          <Link
            to="/"
            className="text-sm text-white/50 transition hover:text-white"
          >
            Back to home
          </Link>
        </div>
      </nav>

      <main className="relative mx-auto max-w-6xl px-6 pt-28 pb-20">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-blue-500/[0.06] blur-[100px]" />
          <div className="absolute bottom-40 left-0 h-[320px] w-[320px] rounded-full bg-violet-600/[0.05] blur-[90px]" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-start lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-[4px] text-blue-400 uppercase">
              Legal
            </p>
            <h1 className="mt-3 font-['Playfair_Display',serif] text-4xl font-bold tracking-tight sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-sm text-white/40">
              Last updated: April 6, 2026
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/50">
              These Terms describe how you may use Cleriko&apos;s marketplace
              and workspace. The product visuals here match what you&apos;ll see
              in the app.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[min(100%,380px)] lg:mx-0 lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/10 via-transparent to-violet-500/10 blur-xl" />
            <img
              src={`${MOCKUP}/ss-dashboard-watchlist-portrait.png`}
              alt="Cleriko product preview on a phone mockup"
              className="relative w-full max-w-[min(100%,320px)] drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-12 [&::-webkit-scrollbar]:hidden">
          {PROMO_GALLERY.map((item) => (
            <div
              key={item.src}
              className="flex w-[min(42vw,180px)] shrink-0 items-end justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] px-2 pt-4 pb-2 sm:w-[200px]"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="h-auto max-h-[280px] w-full object-contain object-bottom sm:max-h-[300px]"
              />
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-10 text-[15px] leading-relaxed text-white/55">
          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              1. Agreement
            </h2>
            <p className="mt-3">
              These Terms &amp; Conditions (&quot;Terms&quot;) govern your
              access to and use of Cleriko&apos;s websites, applications, and
              related services (collectively, the &quot;Services&quot;). By
              accessing or using the Services, you agree to be bound by these
              Terms. If you do not agree, do not use the Services.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              2. The Services
            </h2>
            <p className="mt-3">
              Cleriko provides a marketplace and collaboration platform that
              connects legal professionals with verified clerks for delegated
              legal tasks, communications, file sharing, notifications, and
              payment facilitation where offered. Cleriko is a technology
              platform; it does not provide legal advice, legal representation,
              or regulated legal services. Any legal work is performed by
              independent users, not by Cleriko.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              3. Eligibility &amp; accounts
            </h2>
            <p className="mt-3">
              You must be at least eighteen (18) years old and capable of
              entering a binding contract. You agree to provide accurate
              registration information and to keep your account credentials
              confidential. You are responsible for all activity under your
              account.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              4. User responsibilities
            </h2>
            <p className="mt-3">
              You will comply with applicable laws, court rules, professional
              conduct rules, and confidentiality obligations that apply to you.
              You will not misuse the Services, attempt to circumvent security,
              scrape or overload our systems, harass other users, or upload
              unlawful content. You represent that you have the rights and
              authority to share any materials you upload.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              5. Payments &amp; escrow
            </h2>
            <p className="mt-3">
              Where the Services support payments, fees, taxes, and payout
              timing may be shown at checkout or in-product. Escrow or hold
              features, if offered, are provided as described in the product
              experience and may be processed through third-party payment
              partners. Disputes between users regarding deliverables should
              first be addressed through the tools provided in the Services
              where available.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              6. Intellectual property
            </h2>
            <p className="mt-3">
              Cleriko and its licensors retain all rights in the Services,
              branding, and software. Subject to these Terms, Cleriko grants you
              a limited, non-exclusive, non-transferable license to access and
              use the Services for their intended purpose.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              7. Disclaimers
            </h2>
            <p className="mt-3">
              The Services are provided &quot;as is&quot; and &quot;as
              available&quot; without warranties of any kind, express or
              implied, including merchantability, fitness for a particular
              purpose, and non-infringement. Cleriko does not guarantee
              uninterrupted or error-free operation or the accuracy of
              third-party integrations (including court information or alerts).
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              8. Limitation of liability
            </h2>
            <p className="mt-3">
              To the maximum extent permitted by law, Cleriko and its affiliates
              will not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or for lost profits, data, or
              goodwill. Cleriko&apos;s aggregate liability arising out of or
              relating to the Services will not exceed the greater of (a) the
              amounts you paid to Cleriko for the Services in the three (3)
              months preceding the claim or (b) INR 5,000, except where
              prohibited by law.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              9. Indemnity
            </h2>
            <p className="mt-3">
              You will defend and indemnify Cleriko and its affiliates against
              claims arising from your use of the Services, your content, your
              violation of these Terms, or your violation of applicable law.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              10. Termination
            </h2>
            <p className="mt-3">
              We may suspend or terminate access to the Services if you violate
              these Terms or if necessary to protect users or the platform. You
              may stop using the Services at any time. Provisions that should
              survive termination will survive.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              11. Governing law
            </h2>
            <p className="mt-3">
              These Terms are governed by the laws of India, without regard to
              conflict-of-law principles. Courts at Bengaluru, Karnataka shall
              have exclusive jurisdiction, subject to any mandatory provisions
              applicable to consumers.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              12. Changes
            </h2>
            <p className="mt-3">
              We may update these Terms from time to time. We will post the
              updated Terms on this page and update the &quot;Last updated&quot;
              date. Continued use after changes constitutes acceptance of the
              revised Terms.
            </p>
          </section>

          <section>
            <h2 className="font-['Playfair_Display',serif] text-xl font-semibold text-white">
              13. Contact
            </h2>
            <p className="mt-3">
              For questions about these Terms, contact us at{" "}
              <a
                href="mailto:legal@cleriko.in"
                className="text-blue-400 underline-offset-2 transition hover:text-blue-300 hover:underline"
              >
                legal@cleriko.in
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-white/[0.06] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <img
              src="/promo/logo.png"
              alt="Cleriko"
              className="h-5 w-auto opacity-60 brightness-0 invert"
            />
            <span className="font-['Playfair_Display',serif] text-base font-bold">
              Cleriko<span className="text-blue-400">.</span>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-white/35 transition hover:text-white/60"
            >
              Privacy
            </a>
            <span className="text-xs text-white/50">Terms</span>
            <a
              href="#"
              className="text-xs text-white/35 transition hover:text-white/60"
            >
              Contact
            </a>
          </div>
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} Cleriko. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
