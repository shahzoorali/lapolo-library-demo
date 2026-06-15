export default function Footer() {
  return (
    <footer className="mt-16 bg-[var(--header-bg)] text-cream/80">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:justify-between">
          <div>
            <p className="font-display text-xl font-bold tracking-[0.3em] text-white">
              LA&nbsp;POLO
            </p>
            <p className="mt-2 max-w-xs text-sm text-cream/60">
              Premium polo &amp; equestrian photography, licensed for editorial
              and commercial use.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <a href="#" className="hover:text-gold">Licensing</a>
            <a href="#" className="hover:text-gold">Tournaments</a>
            <a href="#" className="hover:text-gold">Players</a>
            <a href="#" className="hover:text-gold">About</a>
            <a href="#" className="hover:text-gold">Contact</a>
            <a href="#" className="hover:text-gold">Press</a>
          </nav>
        </div>
        <div className="mt-8 border-t border-cream/15 pt-6 text-xs text-cream/50">
          © {new Date().getFullYear()} La Polo. Prototype — images are placeholders,
          all licensing flows are non-functional demos.
        </div>
      </div>
    </footer>
  );
}
