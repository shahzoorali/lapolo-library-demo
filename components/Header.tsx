"use client";

import { Search, User } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[var(--header-bg)] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6 md:py-4">
        <Logo />

        <div className="ml-auto hidden flex-1 max-w-md md:block">
          <SearchBar />
        </div>

        <button
          type="button"
          onClick={() => alert("Sign in is a non-functional demo link.")}
          className="ml-auto flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2 text-sm text-cream transition-colors hover:border-gold hover:text-gold md:ml-0"
        >
          <User size={16} />
          <span className="hidden sm:inline">Sign in</span>
        </button>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <SearchBar />
      </div>
    </header>
  );
}

function SearchBar() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Search is a non-functional demo in this prototype.");
      }}
      className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-2"
      role="search"
    >
      <Search size={16} className="text-muted" />
      <input
        type="search"
        placeholder="Search players, tournaments, locations…"
        aria-label="Search the gallery"
        className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"
      />
    </form>
  );
}
