import Link from "next/link";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#privacy", label: "Privacy" },
  { href: "#contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border/60 bg-muted/30 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <Link href="#" className="text-lg font-semibold text-foreground">
              Insurance Decoder
            </Link>
            <p id="about" className="mt-3 text-sm leading-relaxed text-muted-foreground scroll-mt-28">
              We help you read what your policy actually says — so you can decide with confidence.
            </p>
            <p id="privacy" className="mt-4 text-sm leading-relaxed text-muted-foreground scroll-mt-28">
              Questions about privacy or data handling? Reach out via the contact link. We only use what
              you choose to share.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Footer">
            {footerLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-border/60 pt-6 text-xs leading-relaxed text-muted-foreground">
          <strong className="font-medium text-foreground">Disclaimer:</strong> Insurance Decoder is for
          informational purposes only. It is not legal, financial, or insurance advice, and it does not
          replace a licensed professional review of your contract.
        </p>
      </div>
    </footer>
  );
}
